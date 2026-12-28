import * as T from 'three';
import { rng } from './layout.js';
import { quad, target } from './pass.js';

// 3D cumulus density in a wind-sheared volume. All distances in this shader
// are in tens of kilometres. Integrate once per sky change, not per video frame.
const skyFS = /* glsl */ `
uniform sampler2D hdr;
uniform highp sampler3D field;
const float PI = 3.141592654;
const vec3 sun = vec3(-.26,.092,-.961);
vec3 nv(vec3 p) { return textureLod(field,p*(1./96.),0.).xyz; }
float N(vec3 p) {return nv(p).r;}
float hash(vec2 p) { return fract(52.982 * fract(dot(p,vec2(.06711056,.00583715)))); }
float unite(float x,float y,float k){
  float h=max(k-abs(x-y),0.)/k;
  return min(x,y)-h*h*k*.25;
}
float bulge(vec3 q, vec3 c,float r){return length(q-c)-r;}
float masses(vec3 p) {
  // Overlapping cells grow at different rates. Distant feeder bank is flatter.
  vec3 q=p;
  q.x+=.12*q.y;
  float d=bulge(q,vec3(.11,.23,-1.13),.245);
  d=unite(d,bulge(q,vec3(.061,.395,-1.118),.172),.062);
  d=unite(d,bulge(q,vec3(.023,.538,-1.126),.124),.028);
  d=unite(d,bulge(q,vec3(-.039,.475,-1.107),.096),.045);
  d=unite(d,bulge(q,vec3(.16,.446,-1.08),.091),.024);
  d=unite(d,bulge(q,vec3(.229,.335,-1.064),.109),.041);
  d=unite(d,bulge(q,vec3(.033,.312,-.969),.082),.029);
  d=unite(d,bulge(q,vec3(-.092,.218,-1.107),.146),.034);
  d=unite(d,bulge(q,vec3(.375,.174,-1.214),.167),.043);
  d=unite(d,bulge(q,vec3(-.61,.251,-1.22),.135),.043);
  d=unite(d,bulge(q,vec3(-.49,.18,-1.16),.147),.035);
  return max(d,.104-q.y);
}
float density(vec3 p, bool fine) {
  vec3 f=nv(p*17.)-.5;
  p+=.046*f+.018*(nv(41.*p)-.5);
  float d=masses(p);
  if(d>.094)return 0.;
  float n=.108*(N(p*13.4)-.57)+.063*(N(p*34.8)-.57)+.028*(N(p*75.3)-.58);
  if(fine)n+=.015*(N(p*166.)-.57)+.007*(N(p*355.)-.53)+.0035*(N(p*805.)-.48);
  return smoothstep(.001,.036,-d+n)*(.67+.48*f.y);
}
vec3 sky(vec3 d) {
  float h=clamp(d.y,0.,1.);
  float a=atan(d.x,-d.z);
  vec2 texcoord=vec2(fract(.630+a/(2.*PI)),asin(h)/PI+.5);
  vec3 photo=texture2D(hdr,texcoord).rgb;
  float glow=pow(max(0.,dot(d,sun)),6.);
  vec3 high=vec3(.009,.054,.21);
  vec3 mid=vec3(.10,.143,.378);
  vec3 low=mix(vec3(.39,.24,.355),vec3(2.54,.41,.122),glow);
  vec3 grad=mix(low,mid,smoothstep(.04,.375,h));
  grad=mix(grad,high,smoothstep(.215,.78,h));
  float energy=dot(photo,vec3(.28,.61,.11));
  float ref=1.0+.45*exp(-h*4.);
  vec3 detail=clamp((photo+energy*.22)/(ref*1.35),vec3(.14),vec3(3.));
  vec3 col=grad*mix(vec3(1.),detail,.78);
  col+=photo*vec3(.044,.032,.036)*(.28+.74*glow);
  col+=vec3(.61,.182,.056)*pow(max(0.,dot(d,sun)),43.);
  // Broken, high-altitude cirrus catch residual amber light.
  vec3 p=d/(h+.14);
  p.y+=.12*p.x;
  vec3 t=vec3(p.x*.9,p.y*5.,p.z*2.7);
  float f=.52*N(t*4.2)+.25*N(t*9.3)+.135*N(t*19.)+.07*N(t*37.);
  col=mix(col,col*.76+mix(vec3(.105,.066,.18),vec3(.69,.172,.11),glow)*.78,
      smoothstep(.525,.693,f)*smoothstep(.0,.11,h)*.79);
  if(d.y<0.) col=mix(col,vec3(.02,.031,.061),smoothstep(.0,.125,-d.y));
  return col;
}
void main() {
  float a=(vUv.x-.5)*2.*PI;
  float lat=(vUv.y-.5)*PI;
  vec3 rd=vec3(cos(a)*cos(lat),sin(lat),sin(a)*cos(lat));
  vec3 base=sky(rd);
  if(rd.z>-.63 || rd.y<.03 || rd.y>.69) {gl_FragColor=vec4(base*.73,1.);return;}
  float vz=1./max(.1,-rd.z);
  float t=.777*vz;
  float end=1.46*vz;
  float stepLen=.0053;
  t+=hash(gl_FragCoord.xy)*stepLen;
  float tr=1.;
  vec3 result=vec3(0.);
  vec3 toSun=normalize(vec3(-.88,.21,-.57));
  for (int i=0;i<175;i++){
    vec3 p=rd*t;
    float dr=masses(p);
    if(dr>.11){ t+=max(.014,(dr-.071)*.92); if(t>end)break; continue; }
    float rho=density(p,true);
    if(rho>.004) {
      float tau=0.;
      float ds=.009;
      float st=.004;
      for(int j=0;j<7;j++){
        st+=ds;
        tau+=density(p+toSun*st,false)*ds;
        ds*=1.71;
      }
      float direct=exp(-27.*tau);
      float scatter=exp(-9.4*tau);
      float top=smoothstep(.11,.68,p.y);
      vec3 ambient=mix(vec3(.128,.065,.132),vec3(.063,.077,.20),top);
      ambient*=.71+.34*smoothstep(-.05,.05,dr)+.4*top;
      vec3 radiance=ambient+mix(vec3(1.26,.158,.036),vec3(1.92,.426,.125),top)*direct
         +vec3(.51,.095,.10)*scatter;
      radiance+=vec3(.54,.252,.088)*pow(direct,3.)*top;
      float alpha=1.-exp(-rho*stepLen*170.);
      result+=tr*alpha*radiance;
      tr*=1.-alpha;
      if(tr<.004)break;
    }
    t+=stepLen;
    if(t>end)break;
  }
  float haze=.046+.36*exp(-max(.0,rd.y-.07)*11.);
  gl_FragColor=vec4(mix(result+tr*base,base,haze)*.73,1.);
}
`;
export function makeSky(renderer, scene, hdr, low = false) {
  const size = 96;
  const noise = new Uint8Array(size ** 3 * 4);
  const random = rng(73192);
  for (let i = 0; i < noise.length; i++) noise[i] = random() * 256;
  const field = new T.Data3DTexture(noise, size, size, size);
  field.minFilter = field.magFilter = T.LinearFilter;
  field.wrapS = field.wrapT = field.wrapR = T.RepeatWrapping;
  field.needsUpdate = true;
  const n = low ? 2048 : 4096;
  hdr.wrapS = T.RepeatWrapping;
  const pano = target(n, n / 2, { wrapS: T.RepeatWrapping, minFilter: T.LinearFilter });
  const proc = quad(skyFS, { hdr, field });
  proc(renderer, pano);
  renderer.setRenderTarget(null);
  proc.mat.dispose();
  field.dispose();
  hdr.dispose();
  const env = pano.texture;
  env.name = 'Wakaba dusk';
  // Keep the high-resolution panorama for visible pixels. PMREM filters the same
  // radiance independently for roughness-dependent indirect specular response.
  env.mapping = T.EquirectangularReflectionMapping;
  const pmrem = new T.PMREMGenerator(renderer);
  const filtered = pmrem.fromEquirectangular(env);
  pmrem.dispose();
  scene.environment = filtered.texture;
  scene.environmentIntensity = 0.52;
  const dome = new T.Mesh(
    new T.SphereGeometry(1, 48, 32),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      depthTest: true,
      uniforms: { uDusk: { value: env } },
      vertexShader: `varying vec3 dir;
      void main(){dir=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`,
      fragmentShader: `varying vec3 dir;uniform sampler2D uDusk;
      void main(){vec3 v=normalize(dir);vec2 uv=vec2(atan(v.z,v.x)*.159154943+.5,asin(clamp(v.y,-1.,1.))*.318309886+.5);
        gl_FragColor=vec4(texture2D(uDusk,uv).rgb,1.);
      }`,
    }),
  );
  dome.name = 'Nyudo • summer sky';
  dome.frustumCulled = false;
  dome.renderOrder = 900;
  dome.userData.excludeGI = true;
  scene.add(dome);
  return { dome, env, pano, filtered };
}

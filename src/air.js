import * as T from 'three';
import { emitterShader } from './emitters.js';
import { quad, target } from './pass.js';

// Single scattering in small volumes around the lights, distinct from
// optical glare. Intersect the eye ray with each volume and terminate it
// at the first visible surface. Integrate in angle around the light so
// that close approaches receive more samples than the empty air between.
const fragment = /* glsl */ `
uniform highp sampler2D depthTex, uShadowMap;
uniform vec3 uTile;
uniform vec2 planes, focal;
uniform mat3 toWorld;
uniform vec3 eye;
uniform int sources[COUNT];
uniform float gain;
${emitterShader}
float visibility(int id, vec3 point){
  float tile=lamp(id,3).x;
  mat4 vp=mat4(lamp(id,4),lamp(id,5),lamp(id,6),lamp(id,7));
  vec4 p=vp*vec4(point,1.);
  vec3 v=.5+.5*p.xyz/max(.0001,p.w);
  if(p.w<.11||max(abs(v.x-.5),abs(v.y-.5))>.496||v.z>1.)return 1.;
  vec2 uv=(vec2(mod(tile,uTile.x),floor(tile/uTile.x))+v.xy)/uTile.xy;
  return step(v.z-.0005,textureLod(uShadowMap,uv,0.).x);
}
void main(){
  float z=textureLod(depthTex,vUv,0.).r;
  float linearZ=planes.x*planes.y/(planes.y-z*(planes.y-planes.x));
  vec3 view=vec3((vUv*2.-1.)*focal,-1.);
  vec3 d=toWorld*normalize(view);
  float limit=min(linearZ*length(view),54.);
  float offset=.25+.5*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec3 total=vec3(0.);
  for(int j=0;j<COUNT;j++){
    int id=sources[j];
    vec4 meta=lamp(id,3);
    vec3 loc=lamp(id,0).xyz;
    bool head=meta.y>1.5;
    float radius=head?8.8:4.15;
    vec3 delta=loc-eye;
    float t0=dot(delta,d);
    float h2=max(.0,dot(delta,delta)-t0*t0);
    if(h2>=radius*radius||t0+radius<=0.||t0-radius>=limit)continue;
    float chord=sqrt(radius*radius-h2);
    float a=max(.0,t0-chord),b=min(t0+chord,limit);
    if(head){
      // Drop samples behind the reflector or entirely above the cutoff.
      vec3 beam=lamp(id,2).xyz;
      float w=dot(d,beam);
      float first=dot(delta,beam);
      if(max(a*w,b*w)<first)continue;
      float crossing=first/(abs(w)>.00001?w:.00001);
      if(w>0.)a=max(a,crossing);else b=min(b,crossing);
      if(min(eye.y+d.y*a,eye.y+d.y*b)>loc.y+.86)continue;
    }else{
      if(min(eye.y+d.y*a,eye.y+d.y*b)>loc.y)continue;
    }
    if(b<=a)continue;
    float h=sqrt(h2+(head?.102:.24));
    float low=atan((a-t0)/h),high=atan((b-t0)/h);
    float dt=(high-low)/float(STEPS);
    vec3 sum=vec3(0.);
    for(int k=0;k<STEPS;k++){
      float r=tan(low+(float(k)+offset)*dt);
      float t=t0+h*r;
      vec3 p=eye+d*t;
      float dist;vec3 L;
      vec3 light=powerAt(id,p,L,dist);
      if(light.r<.0002)continue;
      float angular=1.+1.75*pow(max(0.,dot(L,d)),5.);
      float edge=(1.-smoothstep(radius*.55,radius,dist))*smoothstep(.0,.32,dist);
      float extinction=exp(-.017*t);
      float density=head?.00079:.00066;
      sum+=light*(edge*angular*density*visibility(id,p)*extinction*(1.+r*r));
    }
    total+=sum*(h*dt);
  }
  gl_FragColor=vec4(total*gain,linearZ);
}`;
const resolve = /* glsl */ `
uniform sampler2D haze;
uniform vec2 pixel;
void main(){
  vec4 c=texture2D(haze,vUv);
  vec3 sum=c.rgb*2.;
  float W=2.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec4 n=textureLod(haze,vUv+vec2(float(x),float(y))*pixel,0.);
    float w=exp2(-abs(c.a-n.a)/(.016+.051*c.a));
    sum+=w*n.rgb;W+=w;
  }
  gl_FragColor=vec4(sum/W,c.a);
}`;
export function lightInAir(ctx, camera, shared, low) {
  const lights = [];
  ctx.sources.forEach((s, id) => {
    if (s.type === 'street' || s.type === 'headlight') lights.push(id);
  });
  const quarter = target(),
    filtered = target();
  const integrate = quad(
    fragment,
    {
      eye: camera.position,
      toWorld: new T.Matrix3(),
      depthTex: null,
      planes: new T.Vector2(camera.near, camera.far),
      focal: new T.Vector2(),
      sources: new Int32Array(lights),
      gain: 1,
      uLamps: shared.uLamps.value,
      uZones: shared.uZones.value,
      uShadowMap: shared.uShadowMap.value,
      uTile: shared.uTile.value,
    },
    { COUNT: lights.length, STEPS: low ? 6 : 11 },
  );
  const filter = quad(resolve, { haze: quarter.texture, pixel: new T.Vector2() });
  return {
    texture: filtered.texture,
    resize(w, h) {
      const size = low ? 6 : 4;
      quarter.setSize(Math.ceil(w / size), Math.ceil(h / size));
      filtered.setSize(quarter.width, quarter.height);
      filter.u.pixel.value.set(1 / quarter.width, 1 / quarter.height);
    },
    render(renderer, depth, gain) {
      const f = Math.tan(0.5 * T.MathUtils.degToRad(camera.fov));
      integrate.u.focal.value.set(f * camera.aspect, f);
      integrate.u.toWorld.value.setFromMatrix4(camera.matrixWorld);
      integrate.u.depthTex.value = depth;
      integrate.u.gain.value = shared.uLampsOn.value * (shared.uLightingView.value ? 0 : gain);
      integrate(renderer, quarter);
      filter(renderer, filtered);
    },
  };
}

import * as T from 'three';
import { quad, target } from './pass.js';

// Contact occlusion in reconstructed view space. Choose a neighbour on the same
// surface at depth discontinuities so wires don't darken the sky behind them.
const contactFS = /* glsl */ `
uniform highp sampler2D depthTex;
uniform vec2 planes, focal, pixel;
float linearZ(vec2 uv) {
  float z=textureLod(depthTex,uv,0.).r;
  return planes.x*planes.y/(planes.y-z*(planes.y-planes.x));
}
vec3 locate(vec2 uv) {return vec3((2.*uv-1.)*focal,-1.)*linearZ(uv);}
vec3 tangent(vec3 P,vec2 stepUV){
  vec3 a=locate(vUv+stepUV)-P;
  vec3 b=P-locate(vUv-stepUV);
  return abs(a.z)<abs(b.z)?a:b;
}
void main() {
  vec3 P=locate(vUv);
  float z=-P.z;
  if(z>37.) {gl_FragColor=vec4(1.,z,0.,1.);return;}
  vec3 X=tangent(P,vec2(pixel.x,0.)),Y=tangent(P,vec2(0.,pixel.y));
  vec3 N=normalize(cross(X,Y));
  float rot=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  float radius=clamp(.17+.017*z,.18,.55);
  vec2 extent=radius/(2.*focal*z);
  float sum=0.;
  float norm=0.;
  for(int j=0;j<TAPS;j++){
    float q=(float(j)+.52)/float(TAPS);
    float phi=2.399963*float(j)+rot;
    vec2 offset=vec2(cos(phi),sin(phi))*extent*(.06+.94*q*q);
    vec3 V=locate(vUv+offset)-P;
    float len=length(V);
    float occ=max(0.,(dot(N,V)-.0026*z-.002)/(len+.0001)-.049);
    float weight=1.-.41*q;
    sum+=weight*occ*(1.-smoothstep(.012,radius,len));
    norm+=weight;
  }
  float occlusion=clamp(sum*3.35/norm,.0,.78);
  gl_FragColor=vec4(1.-occlusion,z,0.,1.);
}
`;
const bilateralFS = /* glsl */ `
uniform sampler2D aotex;
uniform vec2 stepv;
void main(){
  vec2 c=texture2D(aotex,vUv).rg;
  float sum=c.x*1.3,weight=1.3;
  for (int i=1;i<=3;i++){
    for (int j=-1;j<2;j+=2){
      vec2 n=textureLod(aotex,vUv+stepv*float(i*j),0.).rg;
      float w=exp2(-abs(c.y-n.y)/(.012+.014*c.y)-float(i*i)*.252);
      sum+=n.x*w;weight+=w;
    }
  }
  gl_FragColor=vec4(sum/weight,c.y,0.,1.);
}
`;
// Average log luminance of the actual HDR image, using a centre-weighted
// meter. Mipmap reduction followed by temporal adaptation stays on the GPU.
const meterFS = /* glsl */ `
uniform sampler2D frameTex,mistTex;
void main(){
  vec3 light=texture2D(frameTex,vUv).rgb+texture2D(mistTex,vUv).rgb;
  float l=clamp(dot(light,vec3(.2126,.7152,.0722)),.0035,1.65);
  float w=1.-.68*smoothstep(.03,.61,length(vUv-vec2(.5,.46)));
  gl_FragColor=vec4(log2(l)*w,w,0.,1.);
}
`;
const irisFS = /* glsl */ `
uniform sampler2D prev,reading;
uniform float dt,ev,automatic;
void main(){
  vec2 meter=textureLod(reading,vec2(.5),6.).xy;
  float logL=meter.x/max(.001,meter.y);
  float goal=mix(1.37,clamp(exp2((-3.9-logL)*.475),.73,2.38),automatic)*exp2(ev);
  float old=texture2D(prev,vec2(.5)).x;
  float timeConstant=goal>old?1.87:3.27;
  float value=mix(old,goal,1.-exp(-timeConstant*dt));
  if(dt>2.)value=goal;
  gl_FragColor=vec4(value,goal,logL,1.);
}
`;
// Two tent-filter pyramids give the optical diffusion a broad shoulder.
const downFS = /* glsl */ `
uniform sampler2D source;
uniform vec2 taps;
uniform float first;
vec3 highlight(vec2 q){
  vec3 c=texture2D(source,q).rgb;
  if(first>0.){
    float l=max(max(c.x,c.y),c.z);
    c*=smoothstep(.25,1.31,l);
  }
  return c;
}
void main(){
  vec3 c=highlight(vUv)*.25;
  c+=highlight(vUv+taps)*.125+highlight(vUv-taps)*.125;
  c+=highlight(vUv+taps*vec2(-1.,1.))*.125+highlight(vUv+taps*vec2(1.,-1.))*.125;
  c+=highlight(vUv+vec2(taps.x*1.43,0.))*.0625+highlight(vUv-vec2(taps.x*1.43,0.))*.0625;
  c+=highlight(vUv+vec2(0.,taps.y*1.43))*.0625+highlight(vUv-vec2(0.,taps.y*1.43))*.0625;
  gl_FragColor=vec4(c,1.);
}
`;
const upFS = /* glsl */ `
uniform sampler2D sharper,broader;
uniform vec2 taps;
void main(){
  vec3 sum=vec3(0.);
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
    vec2 a=vec2(i,j);
    sum+=textureLod(broader,vUv+a*taps,0.).rgb*((2.-abs(a.x))*(2.-abs(a.y))*.0625);
  }
  gl_FragColor=vec4(sum*.805+texture2D(sharper,vUv).rgb*.38,1.);
}
`;
const gradeFS = /* glsl */ `
uniform sampler2D frameTex,glare,iris,aoTex,mistTex;
uniform float film,vignette,bloom,distort,grain,clock,ao,aberration;
uniform vec2 pixel;
float rand(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));a+=dot(a,a.yxz+33.33);return fract((a.x+a.y)*a.z);}
vec3 display(vec3 x){
  // Filmic shoulder and partial luminance preservation near saturation.
  vec3 c=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);
  // Compress the highest stops gradually so warm glass ribs survive.
  vec3 shoulder=max(vec3(.0),c-.946);
  c=min(c,vec3(.946))+shoulder/(1.+shoulder*9.8);
  vec3 grey=vec3(dot(c,vec3(.226,.704,.07)));
  c=mix(grey,c,.992);
  return clamp(c,0.,1.);
}
vec3 encode(vec3 linearRGB){
  return mix(12.92*linearRGB,1.055*pow(max(linearRGB,0.),vec3(.4166667))-.055,step(.0031308,linearRGB));
}
void main(){
  vec2 p=vUv-.5;
  vec2 lens=p*2.;
  float rsq=dot(lens,lens);
  vec2 uv=.5+p*(1.+distort*(rsq-2.));
  vec2 chroma=p*(aberration*rsq);
  vec3 src=texture2D(frameTex,uv).rgb;
  if(aberration>0.){
    src.r=texture2D(frameTex,uv+chroma).r;
    src.b=texture2D(frameTex,uv-chroma).b;
  }
  float light=dot(src,vec3(.2126,.7152,.0722));
  float attenuation=texture2D(aoTex,uv).r;
  src*=mix(1.,attenuation,ao*(1.-smoothstep(.19,.62,light)));
  vec3 flare=texture2D(glare,uv).rgb;
  vec3 c=src+flare*bloom+texture2D(mistTex,uv).rgb;
  float exposure=texture2D(iris,vec2(.5)).r;
  c*=exposure*(1.-vignette*smoothstep(.06,1.93,rsq));
  // Emulate mild tungsten halation and a cool blue-sensitive shadow response.
  vec3 tinted=c*vec3(.988,1.025,1.064);
  vec3 mid=display(max(vec3(0.),mix(c,tinted,film)));
  vec3 col=encode(mid);
  vec3 toe=vec3(.012,.021,.036);
  col=col*(1.-toe)+toe;
  float y=dot(col,vec3(.23,.68,.09));
  float noise=rand(gl_FragCoord.xy+fract(clock*.135)*990.)+rand(gl_FragCoord.yx+fract(clock*.167)*762.)-1.;
  col+=noise*grain*(.72+1.12*sqrt(max(.0,y*(1.-y))));
  gl_FragColor=vec4(clamp(col,0.,1.),1.);
}
`;

export function optics(renderer, camera, low, air) {
  const sceneRT = target(1, 1, {
    depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
    depthBuffer: true,
    samples: low ? 0 : 4,
  });
  const meter = target(64, 64, { minFilter: T.LinearMipmapLinearFilter, generateMipmaps: true });
  const iris = [target(), target()];
  const occlusion = [target(), target()];
  const bright = Array.from({ length: 6 }, () => target());
  const blur = Array.from({ length: 5 }, () => target());
  const contact = quad(
    contactFS,
    {
      depthTex: sceneRT.depthTexture,
      planes: new T.Vector2(camera.near, camera.far),
      pixel: new T.Vector2(),
      focal: new T.Vector2(),
    },
    { TAPS: low ? 10 : 17 },
  );
  const bilateral = quad(bilateralFS, { aotex: null, stepv: new T.Vector2() });
  const read = quad(meterFS, { frameTex: sceneRT.texture, mistTex: air.texture });
  const adapt = quad(irisFS, { prev: null, reading: meter.texture, dt: 0, ev: 0, automatic: 1 });
  const down = quad(downFS, { source: null, taps: new T.Vector2(), first: 1 });
  const up = quad(upFS, { broader: null, sharper: null, taps: new T.Vector2() });
  const grade = quad(gradeFS, {
    frameTex: sceneRT.texture,
    mistTex: air.texture,
    glare: blur[0].texture,
    iris: null,
    aoTex: occlusion[0].texture,
    film: 1,
    vignette: 0.285,
    bloom: 0.132,
    grain: 0.017,
    distort: 0.016,
    aberration: 0.0011,
    ao: 0.915,
    clock: 0,
    pixel: new T.Vector2(),
  });
  let idx = 0,
    first = true;
  const settings = {
    exposure: 0,
    auto: true,
    scattering: 1,
    bloom: 0.132,
    grain: 0.017,
    lens: 0.016,
    ao: 0.915,
    film: 1,
  };
  function resize(w, h, samples = 4) {
    if (sceneRT.samples !== samples && sceneRT.width === w && sceneRT.height === h) sceneRT.dispose();
    sceneRT.samples = samples;
    sceneRT.setSize(w, h);
    air.resize(w, h);
    for (const rt of occlusion)
      rt.setSize(Math.ceil(w * (low ? 0.5 : 0.79)), Math.ceil(h * (low ? 0.5 : 0.79)));
    for (let i = 0; i < bright.length; i++) {
      const W = Math.max(1, w >> (i + 1)),
        H = Math.max(1, h >> (i + 1));
      bright[i].setSize(W, H);
      blur[i]?.setSize(W, H);
    }
    contact.u.pixel.value.set(1 / w, 1 / h);
    grade.u.pixel.value.set(1 / w, 1 / h);
  }
  function finish(dt, time, snap = false) {
    air.render(renderer, sceneRT.depthTexture, settings.scattering);
    read(renderer, meter);
    adapt.u.prev.value = iris[idx].texture;
    adapt.u.dt.value = first || snap ? 10 : dt;
    adapt.u.ev.value = settings.exposure;
    adapt.u.automatic.value = settings.auto ? 1 : 0;
    idx = 1 - idx;
    adapt(renderer, iris[idx]);
    first = false;
    const px = occlusion[0].width,
      py = occlusion[0].height;
    if (settings.ao > 0) {
      const f = Math.tan(0.5 * T.MathUtils.degToRad(camera.fov));
      contact.u.focal.value.set(f * camera.aspect, f);
      contact(renderer, occlusion[0]);
      for (let j = 0; j <= 1; j++) {
        bilateral.u.stepv.value.set((1 - j) / px, j / py);
        bilateral.u.aotex.value = occlusion[j].texture;
        bilateral(renderer, occlusion[1 - j]);
      }
    }
    if (settings.bloom > 0) {
      for (let i = 0; i < bright.length; i++) {
        const src = i ? bright[i - 1] : sceneRT;
        down.u.source.value = src.texture;
        down.u.first.value = i === 0 ? 1 : 0;
        down.u.taps.value.set(1.04 / src.width, 1.04 / src.height);
        down(renderer, bright[i]);
      }
      for (let i = blur.length - 1; i >= 0; i--) {
        const src = blur[i + 1] || bright[i + 1];
        up.u.sharper.value = bright[i].texture;
        up.u.broader.value = src.texture;
        up.u.taps.value.set(1.29 / src.width, 1.29 / src.height);
        up(renderer, blur[i]);
      }
    }
    grade.u.iris.value = iris[idx].texture;
    grade.u.clock.value = time;
    grade.u.bloom.value = settings.bloom;
    grade.u.grain.value = settings.grain;
    grade.u.distort.value = settings.lens;
    grade.u.aberration.value = settings.lens * 0.0625;
    grade.u.vignette.value = 0.285 * settings.film;
    grade.u.film.value = settings.film;
    grade.u.ao.value = settings.ao;
    grade(renderer);
  }
  function inspect() {
    const buf = new Uint16Array(4);
    renderer.readRenderTargetPixels(iris[idx], 0, 0, 1, 1, buf);
    const [exposure, goal, logLuminance] = Array.from(buf, T.DataUtils.fromHalfFloat);
    return { exposure, goal, logLuminance };
  }
  // Inspection only. Playback and metering never transfer an HDR frame
  // to the CPU. Sampling the centre square is enough to confirm the path,
  // but a full frame catches singular highlights on the fixtures as well.
  function inspectRadiance() {
    const buf = new Uint16Array(sceneRT.width * sceneRT.height * 4);
    renderer.readRenderTargetPixels(sceneRT, 0, 0, sceneRT.width, sceneRT.height, buf);
    let peak = 0,
      aboveOne = 0,
      invalid = 0;
    const samples = [];
    let negative = 0,
      nonfinite = 0;
    for (let i = 0; i < buf.length; i += 4) {
      const high = Math.max(buf[i], buf[i + 1], buf[i + 2]);
      if (high >= 0x7c00) {
        // Negative zero is a valid result of an empty reflected ray.
        for (let c = 0; c < 3; c++) {
          const value = T.DataUtils.fromHalfFloat(buf[i + c]);
          if (!Number.isFinite(value) || value < -0.00001) {
            invalid++;
            if (!Number.isFinite(value)) nonfinite++;
            else negative++;
            if (samples.length < 10)
              samples.push([
                (i / 4) % sceneRT.width,
                sceneRT.height - 1 - Math.floor(i / 4 / sceneRT.width),
                c,
                String(value),
                buf[i + c],
              ]);
          }
        }
      } else {
        peak = Math.max(peak, high);
        if (high > 0x3c00) aboveOne++;
      }
    }
    return {
      size: [sceneRT.width, sceneRT.height],
      maximum: T.DataUtils.fromHalfFloat(peak),
      aboveOne,
      invalid,
      negative,
      nonfinite,
      samples,
    };
  }
  return { sceneRT, resize, finish, inspect, inspectRadiance, settings };
}

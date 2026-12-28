import * as T from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { lane, rng } from './layout.js';

// The Reflector addon provides an oblique near plane at the water surface.
// We draw it explicitly so the road may use a filtered mip pyramid and a custom BRDF.
export function makeReflection(ctx, renderer, road) {
  const helper = new Reflector(new T.PlaneGeometry(1, 1), {
    textureWidth: 512,
    textureHeight: 256,
    multisample: 0,
    clipBias: 0.00002,
  });
  helper.rotation.x = -Math.PI * 0.5;
  helper.updateMatrixWorld(true);
  const target = helper.getRenderTarget();
  target.depthBuffer = true;
  target.texture.generateMipmaps = true;
  target.texture.minFilter = T.LinearMipmapLinearFilter;
  target.texture.name = 'Alley · planar radiance';
  const vp = new T.Matrix4();
  const uniforms = road.material.userData.surface;
  uniforms.uMirror.value = target.texture;
  uniforms.uMirrorVP.value = vp;
  return {
    resize(w, h) {
      target.setSize(Math.ceil(w), Math.ceil(h));
    },
    render(camera) {
      road.visible = false;
      try {
        helper.onBeforeRender(renderer, ctx.scene, camera);
        const mirrored = helper.getReflectionCamera(camera);
        vp.multiplyMatrices(mirrored.projectionMatrix, mirrored.matrixWorldInverse);
      } finally {
        road.visible = true;
      }
    },
  };
}

function noiseTex() {
  const r = rng(278136),
    n = 512,
    p = new Uint8Array(n * n * 4);
  for (let i = 0; i < p.length; i++) p[i] = Math.round(255 * r());
  const t = new T.DataTexture(p, n, n);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.generateMipmaps = true;
  t.minFilter = T.LinearMipmapLinearFilter;
  t.magFilter = T.LinearFilter;
  t.needsUpdate = true;
  return t;
}

// Sample the same broad-scale water distribution as the GPU without a
// blocking readback. A foot averages out the millimetre-scale aggregate.
export function surfaceMoisture(road) {
  const { data, width } = road.material.userData.surface.uNoise.value.image;
  const lerp = (a, b, t) => a + (b - a) * t;
  function channel(x, y) {
    const ix = Math.floor(x - 0.5),
      iy = Math.floor(y - 0.5);
    const fx = x - 0.5 - ix,
      fy = y - 0.5 - iy;
    const value = (i, j) => data[4 * (((j + width) % width) * width + ((i + width) % width))] / 255;
    return lerp(
      lerp(value(ix, iy), value(ix + 1, iy), fx),
      lerp(value(ix, iy + 1), value(ix + 1, iy + 1), fx),
      fy,
    );
  }
  return (s, x) => {
    const u = x - lane(s);
    const track =
      1 - T.MathUtils.smoothstep(Math.abs(Math.abs(u + Math.sin(s * 0.77) * 0.043) - 0.678), 0.04, 0.331);
    const pool =
      0.45 * channel(u * 0.78 + 21, s * 0.53 + 21) +
      0.26 * channel(u * 1.33 - 64.3, s * 1.63 - 64.3) +
      0.144 * channel(u * 4.3, s * 6.2) +
      0.073 +
      0.045 * track +
      0.098 * T.MathUtils.smoothstep(Math.abs(u), 1.48, 1.87) +
      0.07 * Math.exp(-((u - 0.54) ** 2 * 4 + (s - 3.54) ** 2 * 0.7396));
    return T.MathUtils.smoothstep(pool, 0.33, 0.62);
  };
}

// Red is the open fissure and its dirty rim. Green marks later utility cuts.
// A single non-repeating map follows the full centreline of the street.
function scars() {
  const r = rng(6154);
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 8192;
  const g = c.getContext('2d', { alpha: false });
  g.fillStyle = 'black';
  g.fillRect(0, 0, c.width, c.height);
  g.setTransform(128, 0, 0, -8192 / 96, 256, (8192 * 72) / 96);
  g.lineJoin = g.lineCap = 'round';
  for (let i = 0; i < 20; i++) {
    g.save();
    const cx = (r() - 0.5) * 3.3,
      s = -19 + r() * 85;
    g.translate(cx, s);
    g.rotate((r() - 0.5) * 0.11);
    const w = 0.16 + r() * 0.49,
      q = 0.37 + r() * 2.2;
    g.fillStyle = 'rgb(0,' + Math.round(128 + r() * 125) + ',0)';
    g.strokeStyle = '#ac1700';
    g.lineWidth = 0.016;
    g.fillRect(-w, -q, 2 * w, 2 * q);
    g.strokeRect(-w, -q, 2 * w, 2 * q);
    g.strokeStyle = 'rgba(20,50,0,.68)';
    g.lineWidth = 0.007;
    g.strokeRect(-w - 0.025, -q - 0.025, 2 * w + 0.05, 2 * q + 0.05);
    g.restore();
  }
  g.globalCompositeOperation = 'lighter';
  function crack(x, y, angle, n, scale, branch) {
    const points = [[x, y]];
    for (let j = 0; j < n; j++) {
      angle += (r() - 0.5) * 0.6;
      const a = angle + (r() - 0.5) * 0.89;
      const l = 0.017 + r() * 0.084;
      x += Math.sin(a) * l;
      y += Math.cos(a) * l;
      points.push([x, y]);
      if (branch > 0 && r() < 0.073)
        crack(
          x,
          y,
          angle + (r() < 0.5 ? -1 : 1) * (0.49 + r() * 0.8),
          Math.ceil(n * (0.08 + r() * 0.29)),
          scale * 0.59,
          branch - 1,
        );
    }
    for (const [w, u] of [
      [0.055, 29],
      [0.023, 65],
      [0.011, 181],
    ]) {
      g.strokeStyle = 'rgb(' + u + ',0,0)';
      g.lineWidth = w * scale;
      g.beginPath();
      for (const [x, y] of points) g.lineTo(x, y);
      g.stroke();
    }
  }
  for (let i = 0; i < 124; i++)
    crack(
      (r() - 0.5) * 3.76,
      -19 + r() * 86,
      (r() - 0.5) * Math.PI,
      12 + Math.round(r() * 54),
      0.48 + r() * 0.96,
      2,
    );
  crack(-1.72, 0.96, 1.04, 59, 1.15, 2);
  const t = new T.CanvasTexture(c);
  t.anisotropy = 8;
  return t;
}

const intro = /* glsl */ `
varying vec2 vMeter;
uniform sampler2D uMirror, uA, uB, uNA, uNB, uH, uNoise, uScars;
uniform mat4 uMirrorVP;
uniform float uRain;
uniform float uDrip;
// Isolated drops from overhanging wires and leaves. The wave train is
// computed in metres, not screen coordinates. No rain falls in the air.
vec2 residualDrop(vec2 location,float cameraDist) {
  vec2 cell=floor(location*vec2(.88,.77));
  vec4 rnd=textureLod(uNoise,(cell+vec2(217.5,35.5))/512.,0.);
  float period=3.63+5.1*rnd.w;
  float life=mod(uDrip+period*rnd.z,period);
  vec2 center=vec2(.24)+.52*rnd.xy;
  vec2 delta=location-(cell+center)/vec2(.88,.77);
  float r=length(delta);
  float edge=r-life*.295;
  float phase=edge*137.;
  float envelope=(1.-smoothstep(.016,.095,abs(edge+.024)))*smoothstep(.0,.053,life)*
    (1.-smoothstep(.26,.84,life))*(1.-smoothstep(4.,8.,cameraDist));
  return .028*envelope*sin(phase)*delta/max(.016,r);
}
uniform float uReflect;
uniform int uSurfaceView;
vec4 rn(vec2 p){return texture2D(uNoise,p*(1./512.));}
vec3 reflectedStreet(vec2 uv, float blur, float stretch) {
  vec2 stepv=vec2(0.,stretch);
  vec3 c=textureLod(uMirror,uv,blur).rgb*.26;
  c+=textureLod(uMirror,uv-stepv,blur+.18).rgb*.19;
  c+=textureLod(uMirror,uv+stepv,blur+.18).rgb*.19;
  c+=textureLod(uMirror,uv+stepv*2.35,blur+.46).rgb*.113;
  c+=textureLod(uMirror,uv-stepv*2.35,blur+.46).rgb*.113;
  c+=textureLod(uMirror,uv+stepv*4.3,blur+.84).rgb*.067;
  c+=textureLod(uMirror,uv-stepv*4.3,blur+.84).rgb*.067;
  return c;
}
`;
const surface = /* glsl */ `
vec2 p=vMeter;
vec4 macro=rn(p*vec2(.78,.53)+21.);
vec4 body=rn(p*vec2(1.33,1.63)-64.3);
vec4 small=rn(p*vec2(4.3,6.2));
vec4 grit=rn(p*39.);
vec4 dust=rn(p*140.);
vec2 patchUv=vec2(p.x*.31+.52,p.y*.31);
vec2 original=p/4.04;
vec2 marks=texture2D(uScars,vec2(p.x*.25+.5,(p.y+24.)/96.)+(grit.rg-.5)*vec2(.003,.0002)).rg;
float repair=marks.g;
float split=marks.r;
float blend01=clamp(.05+.35*smoothstep(.35,.76,body.a)+.69*repair,0.,1.);
vec3 gravel=mix(texture2D(uA,original).rgb,texture2D(uB,patchUv).rgb,blend01);
vec3 arh=texture2D(uH,original).rgb;
vec2 grain=mix(texture2D(uNA,original).rg,texture2D(uNB,patchUv).rg,blend01)*2.-1.;
float height=arh.b;
float border=smoothstep(1.48,1.87,abs(p.x));
float track=1.-smoothstep(.04,.331,abs(abs(p.x+sin(p.y*.77)*.043)-.678));
float pool=.45*macro.r+.26*body.r+.144*small.r+.071*grit.b+.045*dust.a+.03*rn(p*15.).b;
pool+=.045*track+.098*border-.028*repair+.084*(.394-height);
pool+=.07*exp(-dot((p-vec2(.54,3.54))*vec2(2.,.86),(p-vec2(.54,3.54))*vec2(2.,.86)));
float puddle=smoothstep(.565,.58,pool)*uRain;
float damp=smoothstep(.316,.568,pool+.035*body.b-.036*grit.g)*uRain;
float wet=mix(.0,.926,damp)+.073*puddle;
vec3 patina=mix(vec3(.475,.494,.55),vec3(.204,.226,.255),wet);
patina*=mix(.893,1.11,macro.b)*(1.-repair*.27)*(1.-split*.845);
patina*=mix(vec3(1.),vec3(.51,.523,.332),border*(.53+.68*small.g));
diffuseColor.rgb=gravel*patina*arh.r*(1.0-.21*track);
diffuseColor.rgb*=1.-puddle*.17;
float rough=mix(.76,.198,wet)+.22*(arh.g-.92)+.14*(height-.4)+.04*(dust.r-.5);
rough=mix(rough,.048+.026*small.a,puddle);
float viewDistance=length(vViewPosition);
vec2 ripple=(rn(p*vec2(8.,13.)).gb-.5)*.004+(rn(p*vec2(49.,90.)).bg-.5)*.002;
if(uDrip>=0.&&puddle>.005&&viewDistance<8.) ripple+=residualDrop(p,viewDistance);
vec2 microSlope=(grain+(dust.ga-.5)*.066)*mix(.82,.31,wet);
microSlope=mix(microSlope,ripple,puddle);
vec3 streetN=normalize(vec3(microSlope.x,1.,-microSlope.y));
`;
const composite = /* glsl */ `
vec3 viewEye=normalize(cameraPosition-ameWorld);
float grazing=1.-saturate(dot(viewEye,streetN));
vec4 reflected=uMirrorVP*vec4(ameWorld,1.);
vec2 screen=reflected.xy/reflected.w*.5+.5;
vec2 slope=microSlope*vec2(.111,.34);
float distFactor=clamp(5./viewDistance,.31,1.);
screen+=slope*distFactor;
float blur=mix(4.12,.66,wet)*(1.-.94*puddle);
blur+=.44*small.b*(1.-puddle);
float varStretch=mix(.028,.0165,wet)*(1.-.971*puddle);
vec3 reflection=reflectedStreet(clamp(screen,.001,.999),blur,varStretch);
// Long, broken tails below bright lamps on the wind-ruffled film.
vec3 gleam=textureLod(uMirror,screen-vec2(0.,varStretch*4.6),2.72).rgb+
           textureLod(uMirror,screen+vec2(0.,varStretch*4.6),2.72).rgb;
gleam+=textureLod(uMirror,screen-vec2(0.,varStretch*7.9),3.49).rgb+
       textureLod(uMirror,screen+vec2(0.,varStretch*7.9),3.49).rgb;
float closeFilm=(1.-smoothstep(4.,12.,viewDistance))*(1.-puddle)*smoothstep(.27,.78,wet);
reflection+=.093*max(gleam-vec3(1.68),vec3(0.))*closeFilm;
reflection*=vec3(1.,1.04,1.08);
float fresnel=.029+.971*pow(grazing,4.16);
float weight=clamp(mix(.02+.057*wet+.019*track,.074,puddle)+fresnel*(.81+.21*puddle),0.,.965);
weight*=smoothstep(.03,.94,wet)*uReflect;
vec3 baseRoad=totalDiffuse+reflectedLight.indirectSpecular*.21;
vec3 specLight=min(reflectedLight.directSpecular,vec3(3.2))*mix(.65,.49,puddle);
outgoingLight=mix(baseRoad,reflection,weight)+specLight;
if(uSurfaceView==1)outgoingLight=vec3(rough);
if(uSurfaceView==2)outgoingLight=vec3(puddle,damp,.13);
if(uSurfaceView==3)outgoingLight=reflection;
`;

export function buildAsphalt(ctx) {
  const p = [],
    uv = [],
    idx = [];
  for (let j = 0; j <= 384; j++) {
    const s = -24 + j * 0.25;
    for (const x of [-1.86, 1.86]) {
      p.push(ctx.lane(s) + x, 0, -s);
      uv.push(x, s);
    }
    const a = 2 * j;
    if (j) idx.push(a - 2, a - 1, a, a, a - 1, a + 1);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mat = new T.MeshStandardMaterial({ name: 'Rain film and aggregate', color: 0xffffff, roughness: 0.5 });
  const data = {
    uMirror: null,
    uMirrorVP: null,
    uA: ctx.tex('asphalt'),
    uB: ctx.tex('patch'),
    uNA: ctx.normal('asphalt'),
    uNB: ctx.normal('patch'),
    uH: ctx.tex('asphalt-arh'),
    uScars: scars(),
    uNoise: noiseTex(),
    uRain: 1,
    uDrip: 0,
    uReflect: 1,
    uSurfaceView: 0,
  };
  mat.userData.surface = Object.fromEntries(Object.entries(data).map(([k, v]) => [k, { value: v }]));
  mat.userData.road = true;
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, mat.userData.surface);
    shader.vertexShader =
      'varying vec2 vMeter;\n' +
      shader.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n vMeter=uv;');
    shader.fragmentShader =
      intro +
      shader.fragmentShader
        .replace('#include <map_fragment>', surface)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(rough,.048,.88);')
        .replace('#include <normal_fragment_maps>', 'normal=normalize(mat3(viewMatrix)*streetN);')
        .replace('#include <opaque_fragment>', composite + '\n#include <opaque_fragment>');
  };
  mat.customProgramCacheKey = () => 'wet-asphalt';
  const mesh = new T.Mesh(geo, mat);
  mesh.name = 'Street · wet asphalt';
  mesh.receiveShadow = true;
  ctx.scene.add(mesh);
  return mesh;
}

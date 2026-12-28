import * as T from 'three';
const records = 8;
const rows = 192;
export const maxLocal = 24;
const POWER = { street: 0.445, headlight: 0.64, porch: 0.23, window: 0.27 };
export function collectLights() {
  const sources = [];
  function light(position, hex, intensity, radius, opt = {}) {
    const { type = 'porch', angle = Math.PI, direction, glow = 0 } = opt;
    const color = new T.Color(hex).multiplyScalar(intensity * POWER[type]);
    const axis = direction?.clone().normalize() || new T.Vector3();
    const cutoff = direction ? Math.cos(angle) : -2;
    const sourceRadius =
      type === 'window' ? 0.695 : type === 'street' ? 0.41 : type === 'headlight' ? 0.17 : glow ? 0.23 : 0.48;
    sources.push({ position, color, radius, axis, cutoff, sourceRadius, type, glow });
  }
  return { light, sources };
}
function table(data, w, h) {
  const t = new T.DataTexture(data, w, h, T.RGBAFormat, T.FloatType);
  t.needsUpdate = true;
  return t;
}
export function clusterLights(sources) {
  const values = new Float32Array(records * sources.length * 4);
  const bins = new Float32Array(rows * maxLocal);
  let maxInRow = 0;
  sources.forEach((s, i) => {
    const at = i * records * 4;
    values.set(
      [
        ...s.position,
        1 / (s.radius * s.radius),
        ...s.color,
        s.sourceRadius,
        ...s.axis,
        s.cutoff,
        -1,
        s.type === 'street' ? 1 : s.type === 'headlight' ? 2 : s.type === 'window' ? 3 : 0,
        0,
        0,
      ],
      at,
    );
  });
  for (let j = 0; j < rows; j++) {
    const z = 24 - (j + 0.5) / 2;
    const lights = sources
      .map((s, i) => ({ ...s, i }))
      .filter((s) => Math.abs(s.position.z - z) < s.radius + 0.26);
    maxInRow = Math.max(maxInRow, lights.length);
    if (lights.length > maxLocal) throw Error('Increase light cluster size — found ' + lights.length);
    lights.forEach((l, k) => {
      bins[j * maxLocal + k] = l.i + 1;
    });
  }
  const uLamps = table(values, records, sources.length),
    uZones = table(bins, maxLocal / 4, rows);
  return { uLamps, uZones, values, maxInRow };
}

export const emitterShader = /* glsl */ `
uniform highp sampler2D uLamps;
uniform highp sampler2D uZones;
int zone(vec3 p) {return clamp(int(floor((24.-p.z)*2.)),0,191);}
int emitter(int row,int i){return int(texelFetch(uZones,ivec2(i/4,row),0)[i%4]) - 1;}
vec4 lamp(int id,int k){return texelFetch(uLamps,ivec2(k,id),0);}
vec3 powerAt(int id, vec3 point, out vec3 L, out float dist) {
  vec4 p=lamp(id,0);
  vec3 v=p.xyz-point;
  float sq=max(.00001,dot(v,v));
  dist=sqrt(sq);
  L=v/dist;
  float t=sq*p.w;
  if(t>=1.)return vec3(0.);
  vec4 outputLight=lamp(id,1);
  vec4 axis=lamp(id,2);
  float cone=1.;
  if(axis.w>-1.5){
    float cosTheta=dot(axis.xyz,-L);
    cone=smoothstep(axis.w,axis.w+.49*(1.-axis.w),cosTheta);
    if(axis.w>.7){
      // A low beam has a wide, shallow footprint with a soft horizon
      // cutoff. Suppress the bright circular pool of a bare spot lamp.
      vec3 right=normalize(cross(vec3(0.,1.,0.),axis.xyz));
      vec3 up=cross(axis.xyz,right);
      vec2 uv=vec2(dot(-L,right),dot(-L,up))/max(.05,cosTheta);
      vec2 core=uv*vec2(2.26,4.96);
      vec2 spill=uv*vec2(1.64,2.95);
      float profile=exp(-dot(core,core))+.57*exp(-dot(spill,spill));
      float cutoff=smoothstep(-.046,.101,.038+.026*uv.x+L.y);
      cone*=profile*cutoff;
    }
  }
  float f=1.-t*t;
  return outputLight.rgb*(cone*f*f/(sq+outputLight.a*outputLight.a));
}
`;

// One depth tile per large light. The rig and occluders are static.
export function shadowAtlas(ctx, renderer, clusters, low = false) {
  const casters = ctx.sources.filter((s) => s.type === 'street' || s.type === 'headlight');
  const cols = 4,
    rows = Math.ceil(casters.length / cols),
    tile = low ? 384 : 768;
  const depth = new T.DepthTexture(cols * tile, rows * tile, T.UnsignedIntType);
  depth.minFilter = depth.magFilter = T.NearestFilter;
  const rt = new T.WebGLRenderTarget(cols * tile, rows * tile, { depthTexture: depth, depthBuffer: true });
  rt.texture.name = 'Shadow atlas';
  const camera = new T.PerspectiveCamera();
  const matDepth = new T.MeshDepthMaterial({ side: T.DoubleSide });
  const list = [],
    cut = new Map();
  ctx.scene.traverse((o) => {
    if (!o.isMesh || !o.visible) return;
    const m = o.material;
    list.push([o, m, o.visible]);
    if (m.transparent || m.userData.road || o.userData.excludeGI || m.emissiveIntensity > 2) {
      o.visible = false;
      return;
    }
    if (m.alphaTest > 0) {
      if (!cut.has(m))
        cut.set(m, new T.MeshDepthMaterial({ side: T.DoubleSide, alphaTest: m.alphaTest, map: m.map }));
      o.material = cut.get(m);
    } else o.material = matDepth;
  });
  const auto = renderer.autoClear;
  try {
    renderer.autoClear = false;
    renderer.setRenderTarget(rt);
    renderer.clear();
    casters.forEach((s, i) => {
      const head = s.type === 'headlight';
      const offset = ctx.sources.indexOf(s) * records * 4;
      const a = i % cols,
        b = Math.floor(i / cols);
      camera.position.copy(s.position);
      camera.up.set(0, head ? 1 : 0, head ? 0 : -1);
      camera.lookAt(s.position.clone().add(s.axis));
      camera.fov = head ? 69 : 129;
      camera.near = 0.11;
      camera.far = s.radius + 0.4;
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld(true);
      const vp = new T.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      clusters.values[offset + 12] = i;
      clusters.values.set(vp.elements, offset + 16);
      rt.viewport.set(a * tile, b * tile, tile, tile);
      renderer.setRenderTarget(rt);
      renderer.render(ctx.scene, camera);
    });
  } finally {
    for (const [object, material, visible] of list) {
      object.material = material;
      object.visible = visible;
    }
    matDepth.dispose();
    for (const m of cut.values()) m.dispose();
    renderer.autoClear = auto;
    renderer.setRenderTarget(null);
  }
  clusters.uLamps.needsUpdate = true;
  return { rt, depth, layout: new T.Vector3(cols, rows, tile) };
}

export const shadowShader = /* glsl */ `
uniform highp sampler2D uShadowMap;
uniform vec3 uTile;
uniform float uLampsOn;
float shadowAt(int id,vec3 p,vec3 n,vec3 L){
  float ix=lamp(id,3).x;
  if(ix<-.5)return 1.;
  mat4 vp=mat4(lamp(id,4),lamp(id,5),lamp(id,6),lamp(id,7));
  float facing=max(0.,dot(n,L));
  vec4 clip=vp*vec4(p+n*(.011+.015*(1.-facing)),1.);
  vec3 v=clip.xyz/clip.w*.5+.5;
  float edge=max(abs(v.x-.5),abs(v.y-.5));
  if(edge>.497||v.z>1.||v.z<0.)return 1.;
  vec2 atlas=(vec2(mod(ix,uTile.x),floor(ix/uTile.x))+v.xy)/uTile.xy;
  float compare=v.z-.0004-.00075*(1.-facing);
  float occlusion=0.;
  vec2 inv=1./(uTile.xy*uTile.z);
  for(int j=0;j<9;j++){
    float angle=float(j)*2.399963;
    vec2 d=vec2(cos(angle),sin(angle))*sqrt(float(j))*.76;
    float z=textureLod(uShadowMap,atlas+d*inv,0.).r;
    occlusion+=step(z,compare);
  }
  return 1.-occlusion*(.89/9.)*(1.-smoothstep(.413,.493,edge));
}
`;

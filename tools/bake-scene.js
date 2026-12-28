import * as T from 'three';
import {
  MeshBVH,
  MeshBVHUniformStruct,
  FloatVertexAttributeTexture,
  BVHShaderGLSL,
  SAH,
  getBVHExtremes,
} from 'three-mesh-bvh';
import { makeWorld } from '../src/world.js';
import { grid } from '../src/lighting.js';
import { emitterShader, maxLocal } from '../src/emitters.js';
import { quad, target } from '../src/pass.js';
import { rng } from '../src/layout.js';

// Each vertex in the offline BVH carries diffuse reflectance or emissive
// radiance. Tiny facets and a fraction of cutout leaves use area sampling.
function collect(scene) {
  const sheets = new Map(),
    parts = [];
  const texel = new T.Color(),
    tmp = new T.Color();
  function sample(t, u, v) {
    if (t.isDataTexture) {
      // Headlamp fluting and the luminaire's ribbed diffuser are linear
      // RGBA byte textures. They do not have a DOM image to draw.
      const { width, height, data } = t.image;
      const i =
        4 * (Math.floor((v - Math.floor(v)) * height) * width + Math.floor((u - Math.floor(u)) * width));
      return texel.setRGB(data[i] / 255, data[i + 1] / 255, data[i + 2] / 255);
    }
    if (!sheets.has(t)) {
      const ctx = new OffscreenCanvas(128, 128).getContext('2d', { willReadFrequently: true });
      ctx.drawImage(t.image, 0, 0, 128, 128);
      sheets.set(t, ctx.getImageData(0, 0, 128, 128).data);
    }
    const a = sheets.get(t);
    const x = (u - Math.floor(u)) * 128,
      y = (v - Math.floor(v)) * 128;
    const i = 4 * ((127 - Math.floor(y)) * 128 + Math.floor(x));
    return texel.setRGB(a[i] / 255, a[i + 1] / 255, a[i + 2] / 255, T.SRGBColorSpace);
  }
  let n = 0,
    ni = 0;
  scene.traverseVisible((o) => {
    if (!o.isMesh || o.userData.excludeGI || o.material.transparent || o.name === 'Drain grilles') return;
    if (o.isInstancedMesh) throw Error('Flatten instance transforms for the bake');
    parts.push(o);
    n += o.geometry.attributes.position.count;
    ni += o.geometry.index?.count || o.geometry.attributes.position.count;
  });
  const points = new Float32Array(n * 3);
  const surface = new Float32Array(n * 4);
  const ids = new Uint32Array(ni);
  const p = new T.Vector3(),
    a = new T.Vector3(),
    b = new T.Vector3(),
    c = new T.Vector3();
  const random = rng(1821);
  let index = 0,
    offset = 0;
  for (const o of parts) {
    const m = o.material,
      g = o.geometry,
      { position, color, uv } = g.attributes;
    const isLeaf = m.alphaTest > 0;
    const isLight = m.emissive && m.emissive.getHex() !== 0 && m.emissiveIntensity > 0.15;
    for (let i = 0; i < position.count; i++) {
      p.fromBufferAttribute(position, i).applyMatrix4(o.matrixWorld);
      p.toArray(points, (offset + i) * 3);
      tmp.copy(m.color);
      if (m.vertexColors && color) tmp.multiply(texel.fromBufferAttribute(color, i));
      if (m.userData.road) tmp.setRGB(0.059, 0.063, 0.071);
      else if (isLeaf) tmp.multiplyScalar(0.47);
      else if (isLight) {
        tmp.copy(m.emissive).multiplyScalar(m.emissiveIntensity);
        if (m.emissiveMap && uv) {
          const u = (Math.floor(uv.getX(i) * 4) + 0.47) / 4;
          const v = (Math.floor(uv.getY(i) * 4) + 0.48) / 4;
          tmp.multiply(sample(m.emissiveMap, u, v));
        }
      } else {
        if (m.map && uv && !m.map.isDataTexture)
          tmp.multiply(sample(m.map, uv.getX(i) + 0.004, uv.getY(i) + 0.003));
        tmp.multiplyScalar(1 - 0.8 * (m.metalness || 0));
      }
      tmp.toArray(surface, (offset + i) * 4);
      surface[(offset + i) * 4 + 3] = isLight || m.isMeshBasicMaterial ? 1 : 0;
    }
    const cnt = g.index?.count || position.count;
    for (let i = 0; i < cnt; i += 3) {
      const t0 = offset + (g.index ? g.index.getX(i) : i);
      const t1 = offset + (g.index ? g.index.getX(i + 1) : i + 1);
      const t2 = offset + (g.index ? g.index.getX(i + 2) : i + 2);
      if (isLeaf && random() > 0.245) continue;
      a.fromArray(points, t0 * 3);
      b.fromArray(points, t1 * 3);
      c.fromArray(points, t2 * 3);
      const area2 = b.sub(a).cross(c.sub(a)).lengthSq();
      if (area2 < 0.000000032 && !isLight) continue;
      ids[index++] = t0;
      ids[index++] = t1;
      ids[index++] = t2;
    }
    offset += position.count;
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(points, 3));
  geo.setIndex(new T.BufferAttribute(ids.slice(0, index), 1));
  const bvh = new MeshBVH(geo, { strategy: SAH, targetLeafSize: 7, maxDepth: 42 });
  const uShape = new MeshBVHUniformStruct();
  uShape.updateFrom(bvh);
  const uSurface = new FloatVertexAttributeTexture();
  uSurface.updateFrom(new T.BufferAttribute(surface, 4));
  return { uShape, uSurface, stats: { triangles: index / 3, depth: getBVHExtremes(bvh)[0].depth.max } };
}

// Stratified incoming directions, an area-weighted diffuse continuation and
// one importance-sampled shadow ray per hit. Keep environment and indirect
// radiance independent so lighting can be inspected without re-baking.
const integrate = /* glsl */ `
precision highp usampler2D;
precision highp isampler2D;
layout(location=1) out vec4 m1;
layout(location=2) out vec4 m2;
${BVHShaderGLSL.common_functions}
${BVHShaderGLSL.bvh_struct_definitions}
${BVHShaderGLSL.bvh_ray_functions}
${emitterShader}
uniform BVH uShape;
uniform highp sampler2D uSurface;
uniform highp sampler2D uEnvironment;
uniform int zFirst, yFirst;
uniform int sampleCount;
uniform vec3 corner;
uniform float span;
const float PI=3.141592654;
uint randSeed;
float nextRand(){
  randSeed=randSeed*1664525u+1013904223u;
  uint word=((randSeed>>((randSeed>>28u)+4u))^randSeed)*277803737u;
  return float((word>>22u)^word)/4294967296.;
}
float Y(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec3 environment(vec3 d){
  if(d.y<0.)return vec3(.003,.004,.006);
  vec2 uv=vec2(atan(d.z,d.x)*.159154943+.5,asin(clamp(d.y,-1.,1.))*.318309886+.5);
  vec3 c=textureLod(uEnvironment,uv,0.).rgb;
  vec3 diffuse=min(c,vec3(2.2,1.25,1.4))*vec3(.77,.94,1.143);
  return diffuse*mix(.56,1.,smoothstep(.0,.32,d.y));
}
vec3 cosineDir(vec3 n){
  float a=nextRand()*2.*PI;
  float r=sqrt(nextRand());
  vec3 x=normalize(cross(abs(n.y)>.8?vec3(1.,0.,0.):vec3(0.,1.,0.),n));
  return r*(x*cos(a)+cross(n,x)*sin(a))+n*sqrt(max(.0,1.-r*r));
}
vec4 trace(vec3 p,vec3 d,out vec3 normal,out float dist){
  uvec4 ids=uvec4(0u);vec3 bary=vec3(0.);float side=0.;
  dist=1000.;normal=vec3(0.);
  vec4 answer=vec4(0.);
  if(bvhIntersectFirstHit(uShape,p,d,ids,normal,bary,side,dist)) {
    answer=textureSampleBarycoord(uSurface,bary,ids.xyz);
  } else {
    dist=1000.;answer=vec4(environment(d),-1.);
  }
  return answer;
}
vec3 local(vec3 pos,vec3 n){
  int row=zone(pos);
  float sum=.0,priority=.0,reach=0.;
  vec3 selected=vec3(0.),dir=vec3(.0,1.,.0);
  for(int i=0;i<${maxLocal};i++){
    int j=emitter(row,i);
    if(j<0)break;
    float dist;vec3 L;
    vec3 contribution=powerAt(j,pos,L,dist)*max(.0,dot(L,n));
    float brightness=Y(contribution);
    sum+=brightness;
    if(nextRand()*sum<brightness){
      priority=brightness;reach=dist;selected=contribution;dir=L;
    }
  }
  if(priority<.000001)return vec3(0.);
  vec3 nn=vec3(0.);float len=1000.;trace(pos,dir,nn,len);
  float vis=len+.098>=reach?1.:.027;
  return selected*(vis*sum/(PI*priority));
}
void main() {
  // A probe occupies a block of 128 fragments. This supplies enough
  // parallel work even when a strip has only a few hundred probes.
  ivec2 uv=ivec2(gl_FragCoord.xy);
  int laneIndex=(uv.x%16)+(uv.y%8)*16;
  ivec3 idx=ivec3(uv.x/16,yFirst+uv.y/8,zFirst);
  vec3 pos=corner+(vec3(idx)+.5)*span;
  randSeed=uint(idx.x*1277+idx.y*4219+idx.z*93157)+2310881u;
  vec3 sky=vec3(0.),bounce=vec3(0.),sMoment=vec3(0.),bMoment=vec3(0.);
  float phase=nextRand()*2.*PI;
  randSeed+=uint(laneIndex)*2654435761u;
  for(int i=laneIndex;i<sampleCount;i+=128){
    float angle=phase+float(i)*2.39996323;
    float y=(float(i)+.5)/float(sampleCount)*2.-1.;
    float rr=sqrt(1.-y*y);
    vec3 dir=vec3(cos(angle)*rr,y,sin(angle)*rr);
    vec3 origin=pos+vec3(nextRand()-.5,nextRand()-.5,nextRand()-.5)*span*.21;
    float dist;vec3 n;
    vec4 hit=trace(origin,dir,n,dist);
    if(hit.a<-.1){
      sky+=hit.rgb;sMoment+=dir*Y(hit.rgb);
      continue;
    }
    vec3 incoming;
    if(hit.a>.5){
      incoming=min(vec3(2.9),hit.rgb);
    }else{
      vec3 p=origin+dist*dir+n*.007;
      vec3 li=local(p,n);
      vec3 toSky=cosineDir(n);
      vec3 n2;float dist2;
      vec4 second=trace(p,toSky,n2,dist2);
      if(second.a<-.1)li+=second.rgb;
      else if(second.a>.5)li+=min(second.rgb,vec3(2.5));
      else {
        // A second wall can see a lit window or a slice of sky hidden
        // from the first. Integrate that transport here, so narrow gates
        // pick up neighbouring light without any extra runtime fetches.
        vec3 p2=p+dist2*toSky+n2*.007;
        vec3 li2=local(p2,n2);
        vec3 n3;float dist3;
        vec4 distant=trace(p2,cosineDir(n2),n3,dist3);
        if(distant.a<-.1)li2+=distant.rgb;
        else if(distant.a>.5)li2+=min(distant.rgb,vec3(2.5));
        else li2+=distant.rgb*(vec3(.074,.10,.155)*(.58+.42*n3.y));
        li+=clamp(second.rgb,vec3(0.),vec3(.88))*li2;
      }
      incoming=clamp(hit.rgb,vec3(0.),vec3(.88))*li;
    }
    incoming=clamp(incoming,vec3(0.),vec3(3.));
    bounce+=incoming;
    bMoment+=dir*Y(incoming);
  }
  gl_FragColor=vec4(sky,bounce.x);
  m1=vec4(bounce.yz,sMoment.xy);
  m2=vec4(sMoment.z,bMoment);
}
`;
// Sum the high-dynamic-range signal before applying nonlinear companding.
// Angular moments must be normalized after all directions have contributed.
const reduceProbes = /* glsl */ `
layout(location=1) out vec4 m1;
layout(location=2) out vec4 m2;
uniform sampler2D partial0,partial1,partial2;
uniform int sampleCount;
float Y(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
void main() {
  ivec2 base=ivec2(gl_FragCoord.xy)*ivec2(16,8);
  vec4 a=vec4(0.),b=vec4(0.),c=vec4(0.);
  for(int y=0;y<8;y++)for(int x=0;x<16;x++){
    ivec2 p=base+ivec2(x,y);
    a+=texelFetch(partial0,p,0);b+=texelFetch(partial1,p,0);c+=texelFetch(partial2,p,0);
  }
  vec3 sky=a.rgb,bounce=vec3(a.a,b.xy);
  vec3 sMoment=vec3(b.zw,c.x),bMoment=c.yzw;
  float norm=1./float(sampleCount);
  vec3 sa=sqrt(sky*norm/1.35);
  vec3 ba=sqrt(bounce*norm/1.6);
  vec3 sm=sMoment/max(Y(sky),.001)*.5+.5;
  vec3 bm=bMoment/max(Y(bounce),.001)*.5+.5;
  gl_FragColor=vec4(sa,ba.x);
  m1=vec4(ba.yz,sm.xy);
  m2=vec4(sm.z,bm);
}
`;
// At the asphalt, the 37.5 cm probes are too widely spaced for tyres, feet
// and clay pots. A second 2.34 cm cosine-weighted, short-range visibility
// pass resolves these contacts without shadow blobs anchored to object origins.
const contactShader = /* glsl */ `
precision highp usampler2D;
precision highp isampler2D;
${BVHShaderGLSL.common_functions}
${BVHShaderGLSL.bvh_struct_definitions}
${BVHShaderGLSL.bvh_ray_functions}
uniform BVH uShape;
uniform int rowStart;
uniform int taps;
float seed(vec2 x){return fract(52.982*fract(dot(x,vec2(.06711056,.00583715))));}
void main() {
  vec2 texel=gl_FragCoord.xy+vec2(0.,float(rowStart));
  vec3 p=vec3(-12.+texel.x*.0234375,.011,-72.+texel.y*.0234375);
  float phase=seed(texel)*6.283185;
  float occlusion=0.;
  for(int j=0;j<taps;j++){
    float q=(float(j)+.5)/float(taps);
    float phi=phase+float(j)*2.39996323;
    vec3 dir=vec3(cos(phi)*sqrt(q),sqrt(1.-q),sin(phi)*sqrt(q));
    uvec4 ids=uvec4(0u);vec3 bary=vec3(0.),norm=vec3(0.);
    float side=0.,dist=10000.;
    bool hit=bvhIntersectFirstHit(uShape,p,dir,ids,norm,bary,side,dist);
    if(hit&&dist<1.6)occlusion+=exp(-2.87*max(0.,dist-.019))*(1.-smoothstep(.59,1.58,dist));
  }
  float visibility=max(.12,1.-occlusion/float(taps)*1.12);
  gl_FragColor=vec4(visibility,0.,0.,1.);
}
`;
async function bakeContacts(renderer, uShape, taps) {
  const size = 1024,
    block = 2,
    full = size * 4;
  const bytes = new Uint8Array(size * full);
  const targetRT = target(size, block, {
    type: T.UnsignedByteType,
    minFilter: T.NearestFilter,
    magFilter: T.NearestFilter,
  });
  const pass = quad(contactShader, { uShape, rowStart: 0, taps });
  const buf = new Uint8Array(size * block * 4);
  for (let y = 0; y < full; y += block) {
    pass.u.rowStart.value = y;
    pass(renderer, targetRT);
    if (renderer.getContext().isContextLost()) throw Error('Context lost tracing contacts at row ' + y);
    renderer.readRenderTargetPixels(targetRT, 0, 0, size, block, buf);
    for (let i = 0; i < buf.length; i += 4) bytes[y * size + i / 4] = buf[i];
    if (y % 512 === 0) progress('contact rows ' + y + ' / ' + full);
    if (y % 32 === 0) await new Promise((ok) => setTimeout(ok, 1));
  }
  pass.mat.dispose();
  targetRT.dispose();
  for (let k = 0; k < bytes.length; k += 49152) {
    const chunk = bytes.subarray(k, k + 49152);
    await window.sendContacts(btoa(String.fromCharCode(...chunk)));
  }
}
const progress = (label) => console.log(label, Math.round(performance.now()));
async function run() {
  const renderer = new T.WebGLRenderer();
  const ctx = await makeWorld(renderer);
  progress('scene');
  const { uShape, uSurface, stats } = collect(ctx.scene);
  progress('BVH ' + JSON.stringify(stats));
  const params = new URLSearchParams(location.search);
  const count = Number(params.get('samples')) || 128;
  const { width: w, height: h, depth: d } = grid;
  if (params.get('contacts') === '1') {
    await bakeContacts(renderer, uShape, Math.min(96, Math.max(24, Math.round(count / 8))));
    progress('contacts done');
    window.done = { sampleCount: count, stats, scene: ctx.stats, contacts: true };
    return;
  }
  // Bound GPU work in every draw. Read each compact strip immediately to
  // avoid a long queue of expensive ray casts on desktop display drivers.
  const strip = count > 1024 ? 1 : count > 512 ? 2 : count > 256 ? 4 : count > 128 ? 8 : 16;
  const partial = target(w * 16, strip * 8, {
    count: 3,
    type: T.HalfFloatType,
    minFilter: T.NearestFilter,
    magFilter: T.NearestFilter,
  });
  const reduce = quad(reduceProbes, {
    sampleCount: count,
    partial0: partial.textures[0],
    partial1: partial.textures[1],
    partial2: partial.textures[2],
  });
  const rt = target(w, strip, {
    count: 3,
    type: T.UnsignedByteType,
    minFilter: T.NearestFilter,
    magFilter: T.NearestFilter,
  });
  const { uLamps, uZones } = ctx.clusters;
  const pass = quad(integrate, {
    uShape,
    uSurface,
    uEnvironment: ctx.sky.env,
    uLamps,
    uZones,
    zFirst: 0,
    yFirst: 0,
    sampleCount: count,
    corner: new T.Vector3(...grid.origin),
    span: grid.step,
  });
  const pixels = w * strip * 4;
  const raw = new Uint8Array(w * h * d * 12),
    buf = new Uint8Array(pixels);
  for (let k = 0; k < d; k++) {
    pass.u.zFirst.value = k;
    for (let y = 0; y < h; y += strip) {
      pass.u.yFirst.value = y;
      pass(renderer, partial);
      reduce(renderer, rt);
      for (let m = 0; m < 3; m++) {
        renderer.readRenderTargetPixels(rt, 0, 0, w, strip, buf, 0, m);
        if (renderer.getContext().isContextLost()) throw Error('Context lost in layer ' + k);
        if (m === 2 && buf.every((n) => n === 0)) throw Error('Empty lighting strip ' + k + ' / ' + y);
        raw.set(buf, ((k * 3 + m) * h + y) * w * 4);
      }
      if (y % 8 === 0) await new Promise((ok) => setTimeout(ok, 1));
    }
    if (!k || (k + 1) % 16 === 0) progress('layers ' + (k + 1) + ' / ' + d);
  }
  const state = {
    sampleCount: count,
    diffuseBounces: 2,
    strip,
    parallelFragments: 128,
    grid,
    stats,
    scene: ctx.stats,
  };
  const gz = await new Response(
    new Blob([raw]).stream().pipeThrough(new CompressionStream('gzip')),
  ).arrayBuffer();
  const bytes = new Uint8Array(gz);
  for (let k = 0; k < bytes.length; k += 49152) {
    const chunk = bytes.subarray(k, k + 49152);
    await window.sendVolume(btoa(String.fromCharCode(...chunk)));
  }
  progress('complete');
  window.done = state;
}
run().catch((e) => {
  console.error(e.stack);
  window.done = { error: e.stack };
});

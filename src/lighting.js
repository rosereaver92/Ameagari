import * as T from 'three';
import { asset } from './assets.js';
import { emitterShader, shadowShader, maxLocal } from './emitters.js';

export const grid = { width: 64, height: 32, depth: 256, step: 0.375, origin: [-12, 0, -72] };

export async function irradianceGrid(empty = false) {
  const { width: w, height: h, depth: d } = grid;
  let bytes;
  if (!empty) {
    const res = await fetch(asset('radiance.bin'));
    if (!res.ok) throw Error('Missing irradiance bake. Run npm run bake.');
    const data = await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    bytes = new Uint8Array(data);
    if (bytes.length !== w * h * d * 12) throw Error('Baked volume dimensions differ from lighting.js');
  }
  const contact = empty
    ? new T.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1)
    : await new T.TextureLoader().loadAsync(asset('contact.webp'));
  contact.flipY = false;
  contact.colorSpace = T.NoColorSpace;
  contact.anisotropy = 4;
  contact.needsUpdate = true;
  const t = empty ? new T.Data3DTexture(new Uint8Array(4), 1, 1, 1) : new T.Data3DTexture(bytes, w, h * 3, d);
  t.format = T.RGBAFormat;
  t.minFilter = t.magFilter = T.LinearFilter;
  t.needsUpdate = true;
  return { texture: t, contact, enabled: !empty };
}

const irradiance = /* glsl */ `
uniform highp sampler3D uGI;
uniform sampler2D uContact;
uniform float uGround;
uniform float uProbeWeight;
uniform float uBounce;
uniform float uSkyLight;
uniform float uSourceGain;
uniform float uFogDist;
uniform vec3 uAmeHaze;
uniform int uLightingView;
vec4 cell(vec3 uv,float level){
  return textureLod(uGI,vec3(uv.x,(uv.y+level)/3.,uv.z),0.);
}
// The atlas stores zeroth-order colour and a luminance-weighted directional
// moment for the sky and for bounced light separately. Convolve with a cosine.
void probe(vec3 p,vec3 n,out vec3 sky,out vec3 bounce,out float ao){
  vec3 coord=(p+vec3(12.,0.,72.)+n*.246)/vec3(24.,12.,96.);
  vec3 margin=vec3(.5/64.,.5/32.,.5/256.);
  vec3 uv=clamp(coord,margin,1.-margin);
  float mask=(1.-smoothstep(.0,.065,length(uv-coord)))*uProbeWeight;
  vec4 a=cell(uv,0.);
  vec4 b=cell(uv,1.);
  vec4 c=cell(uv,2.);
  vec3 S=a.rgb*a.rgb*1.35;
  vec3 B=vec3(a.a,b.xy);B=B*B*1.6;
  vec3 M=vec3(b.zw,c.x)*2.-1.;
  vec3 D=c.yzw*2.-1.;
  vec3 hemisphere=mix(vec3(.032,.035,.059),vec3(.207,.279,.455),n.y*.5+.5);
  vec3 adaptiveSky=S*vec3(2.84,3.04,1.42)+vec3(.014,.025,.031);
  sky=mix(hemisphere,adaptiveSky*max(.19,1.+1.78*dot(n,M)),mask);
  bounce=mix(vec3(.013,.012,.02),B*max(.16,1.+1.74*dot(n,D)),mask);
  ao=mix(.72,clamp((S.b+S.g)*3.95+.13,.05,1.),mask);
}
`;
const lighting = /* glsl */ `
vec3 ameWorld=ameWP;
vec3 wsN=transformNormalByInverseViewMatrix(geometryNormal,viewMatrix);
vec3 ameSky, ameDiffuse;
float ameAO;
probe(ameWorld,wsN,ameSky,ameDiffuse,ameAO);
int row=zone(ameWorld);
for(int i=0;i<${maxLocal};i++){
  int id=emitter(row,i);
  if(id<0)break;
  vec3 L;float dist;
  vec3 energy=powerAt(id,ameWorld,L,dist);
  if(dot(wsN,L)>.0 && energy.r>.00002) {
    IncidentLight fixture;
    fixture.direction=mat3(viewMatrix)*L;
    fixture.color=energy*shadowAt(id,ameWorld,wsN,L)*uLampsOn;
    fixture.visible=true;
    RE_Direct(fixture,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
  }
  #ifdef AME_LEAVES
  else if(energy.r>.00002) {
    float wrap=max(0.,dot(-wsN,L))*.29;
    reflectedLight.directDiffuse+=wrap*energy*material.diffuseColor*(1./PI)*uLampsOn*shadowAt(id,ameWorld,-wsN,L);
  }
  #endif
}
// Suppress the unoccluded environment diffuse term. The environment
// still provides prefiltered specular lighting at the material roughness.
irradiance=PI*(ameSky*uSkyLight+ameDiffuse*uBounce+vec3(.004,.006,.009));
radiance*=mix(.38,1.,ameAO);
`;
const haze = /* glsl */ `
// The contact field is stored in world XZ. Only ground-facing materials
// near grade can receive it. A tyre should not shade the top of its own rim.
float groundWeight=smoothstep(.15,.80,wsN.y)*(1.-smoothstep(.018,.106,abs(ameWorld.y)))*uGround;
vec2 groundUV=(ameWorld.xz+vec2(12.,72.))/vec2(24.,96.);
float visibility=texture2D(uContact,groundUV).r;
gl_FragColor.rgb*=mix(1.,max(.14,visibility),groundWeight);
float fogStrength=1.-exp(-pow(max(0.,length(vViewPosition)-1.)*uFogDist,1.77));
vec3 eyeDir=normalize(ameWorld-cameraPosition);
vec3 fogTint=mix(uAmeHaze,uAmeHaze*vec3(1.42,1.15,1.03),max(0.,-eyeDir.z));
gl_FragColor.rgb=mix(gl_FragColor.rgb,fogTint,fogStrength);
if(uLightingView==1)gl_FragColor.rgb=ameSky;
if(uLightingView==2)gl_FragColor.rgb=ameDiffuse*3.;
if(uLightingView==3)gl_FragColor.rgb=vec3(ameAO*.4);
if(uLightingView==4)gl_FragColor.rgb=diffuseColor.rgb;
`;

export function applyLighting(ctx, clusters, shadows, volume) {
  const values = {
    uBreeze: 0,
    uGI: volume.texture,
    uContact: volume.contact,
    uGround: 1,
    uProbeWeight: volume.enabled ? 1 : 0,
    uLamps: clusters.uLamps,
    uZones: clusters.uZones,
    uShadowMap: shadows.depth,
    uTile: shadows.layout,
    uLampsOn: 1,
    uSourceGain: 1,
    uSkyLight: 1.04,
    uBounce: 1.13,
    uFogDist: 0.0165,
    uAmeHaze: new T.Color(0.102, 0.132, 0.178),
    uLightingView: 0,
  };
  const shared = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, { value: v }]));
  const done = new Set();
  ctx.scene.traverse((mesh) => {
    if (!mesh.isMesh || !mesh.material.isMeshStandardMaterial || done.has(mesh.material)) return;
    const m = mesh.material;
    done.add(m);
    if (m.userData.foliage) m.defines = { ...m.defines, AME_LEAVES: 1 };
    const compile = m.onBeforeCompile,
      priorKey = m.customProgramCacheKey();
    m.onBeforeCompile = function (shader, renderer) {
      compile.call(this, shader, renderer);
      Object.assign(shader.uniforms, shared);
      // At the rim of a subpixel triangle a multisampled pixel centre
      // can lie outside the primitive, extrapolating its corner tints
      // through zero. Interpolate from a covered sample at such edges.
      if (m.vertexColors) {
        const centroid = (chunk) =>
          T.ShaderChunk[chunk].replace('varying vec4 vColor', 'centroid varying vec4 vColor');
        shader.vertexShader = shader.vertexShader.replace(
          '#include <color_pars_vertex>',
          centroid('color_pars_vertex'),
        );
        shader.fragmentShader = shader.fragmentShader
          .replace('#include <color_pars_fragment>', centroid('color_pars_fragment'))
          .replace(
            '#include <color_fragment>',
            '#include <color_fragment>\n diffuseColor.rgb=clamp(diffuseColor.rgb,vec3(0.),vec3(1.));',
          );
      }
      shader.vertexShader =
        'varying vec3 ameWP;\n' +
        shader.vertexShader.replace(
          '#include <project_vertex>',
          `
        #include <project_vertex>
        ameWP=(vec4(mvPosition.xyz-viewMatrix[3].xyz,0.)*viewMatrix).xyz;`,
        );
      if (m.userData.foliage) {
        // Stems stay seated. Wind travels across the lane, and later over
        // the crown. Each spray is a 3D strip, with a higher tip weight.
        shader.vertexShader =
          'uniform float uBreeze;\n' +
          shader.vertexShader.replace(
            '#include <begin_vertex>',
            `
          #include <begin_vertex>
          float top = smoothstep(.48,4.7,position.y);
          float drift = dot(position,vec3(.417,.308,-.402));
          float wind = uBreeze*1.35+drift;
          float gust = .65+.35*sin(.54*uBreeze-.84*drift);
          float tip = .28+.72*fract(uv.y*4.+.996);
          float travel = (.0027+.018*top)*tip*gust;
          transformed.x += travel*(sin(wind)+.32*sin(2.6*wind+position.y*1.21));
          transformed.z += travel*.53*sin(wind*1.4+position.x*1.6);
          transformed.y += travel*.26*sin(2.65*wind+position.z*2.7);`,
          );
      }
      shader.fragmentShader =
        'varying vec3 ameWP;\n' +
        emitterShader +
        shadowShader +
        irradiance +
        shader.fragmentShader
          .replace('#include <lights_fragment_end>', lighting + '\n#include <lights_fragment_end>')
          .replace(
            '#include <emissivemap_fragment>',
            `#include <emissivemap_fragment>
           totalEmissiveRadiance*=uSourceGain;`,
          )
          .replace('#include <fog_fragment>', haze);
    };
    m.customProgramCacheKey = () => priorKey + '-ame-radiance';
    m.needsUpdate = true;
  });
  return shared;
}

export function localProbes(renderer, ctx, road, low = false) {
  const filter = new T.PMREMGenerator(renderer);
  const baked = [];
  const old = road.material;
  // Avoid the planar reflection pass feeding back into the camera used for
  // a local cube. This proxy represents the dark, damp albedo under the film.
  road.material = new T.MeshStandardMaterial({ color: 0x343842, roughness: 0.43 });
  for (const item of ctx.localReflections) {
    const skip = [];
    ctx.scene.traverse((o) => {
      if (
        o.isMesh &&
        o.visible &&
        (item.materials.includes(o.material) || (item.materials.length > 1 && o.name === 'Kei hatchback'))
      ) {
        o.visible = false;
        skip.push(o);
      }
    });
    const target = filter.fromScene(ctx.scene, 0, 0.045, 100, {
      size: low ? 128 : 256,
      position: item.position,
    });
    for (const o of skip) o.visible = true;
    for (const m of item.materials) {
      m.envMap = target.texture;
      m.needsUpdate = true;
    }
    baked.push(target);
  }
  road.material.dispose();
  road.material = old;
  filter.dispose();
  return baked;
}

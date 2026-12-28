import * as T from 'three';

// Depth-tested forward scattering around the bulb, in scene units. The optical
// bloom in optics.js is independent and continues over foreground silhouettes.
export function addHaloes(ctx) {
  const geo = new T.PlaneGeometry(1, 1);
  const items = [];
  for (const s of ctx.sources.filter((l) => l.glow)) {
    const head = s.type === 'headlight';
    const street = s.type === 'street';
    const col = s.color.clone().multiplyScalar(1 / Math.max(0.0001, s.color.r));
    const radius = street ? 2.45 : head ? 1.87 : 0.79;
    const mat = new T.ShaderMaterial({
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      uniforms: {
        power: { value: street ? 0.158 : head ? 0.242 : 0.068 },
        tint: { value: col },
        diameter: { value: radius },
        spot: { value: head ? 1 : 0 },
        forward: { value: s.axis },
      },
      vertexShader: `
      uniform float diameter;uniform float spot;uniform vec3 forward;
      varying vec2 offset;
      varying float strength;
      void main(){
        vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);
        vec3 toEye=normalize(cameraPosition-modelMatrix[3].xyz);
        strength=mix(1.,smoothstep(.59,.972,dot(forward,toEye)),spot);
        float spread=1.+spot*.027*max(0.,-c.z-7.);
        offset=position.xy*2.;
        c.xy+=diameter*position.xy*spread;
        gl_Position=projectionMatrix*c;
      }`,
      fragmentShader: `
      varying vec2 offset;varying float strength;uniform float power;uniform vec3 tint;uniform float spot;
      void main(){
        float d=length(offset);
        float scatter=exp(-5.4*d)*(1.-smoothstep(.68,1.,d));
        float core=exp(-28.*d);
        float h=exp(-abs(offset.y)*114.)*exp(-abs(offset.x)*5.5);
        float v=exp(-abs(offset.x)*139.)*exp(-abs(offset.y)*8.);
        float flare=(scatter*1.52+core*3.4+(.37+spot*.71)*h+.34*v)*power;
        gl_FragColor=vec4(tint*flare*strength,1.);
      }`,
    });
    const sprite = new T.Mesh(geo, mat);
    sprite.position.copy(s.position);
    if (street) sprite.position.y += 0.15;
    if (head) sprite.position.addScaledVector(s.axis, 0.015);
    sprite.name = 'Misted air · ' + s.type;
    sprite.userData.excludeGI = true;
    sprite.renderOrder = 980;
    ctx.scene.add(sprite);
    sprite.updateMatrixWorld(true);
    items.push(sprite);
  }
  return items;
}

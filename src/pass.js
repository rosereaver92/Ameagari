import * as T from 'three';
const screen = new T.Mesh(new T.BufferGeometry());
screen.geometry.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
screen.frustumCulled = false;
const camera = new T.Camera();
export function target(w = 1, h = 1, params = {}) {
  return new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, depthBuffer: false, ...params });
}
export function quad(fragmentShader, values = {}, defines = {}) {
  const mat = new T.ShaderMaterial({
    defines,
    depthTest: false,
    depthWrite: false,
    blending: T.NoBlending,
    uniforms: Object.fromEntries(Object.entries(values).map(([k, v]) => [k, { value: v }])),
    vertexShader: `varying vec2 vUv;
    void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`,
    fragmentShader: 'varying vec2 vUv;\n' + fragmentShader,
  });
  function draw(renderer, destination = null) {
    renderer.setRenderTarget(destination);
    screen.material = mat;
    renderer.render(screen, camera);
  }
  draw.u = mat.uniforms;
  draw.mat = mat;
  return draw;
}

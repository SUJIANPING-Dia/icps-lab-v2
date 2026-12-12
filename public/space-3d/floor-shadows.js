import * as THREE from './vendor/three.module.min.js';

// Bake the distance from the floor to the nearest underside. A narrow penumbra
// grounds feet and casters. A much wider one softens the shade under large props.
// Rebuilt when objects move, not when visitors look around.
export function floorShadows(renderer, room, showcase) {
  const width = 8, length = 12;
  const eye = new THREE.OrthographicCamera(-width / 2, width / 2, length / 2, -length / 2, .001, 1.6);
  eye.up.set(0, 0, 1);
  eye.position.set(0, .014, 0);
  eye.lookAt(0, 1, 0);
  const height = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    vertexShader: `
      void main(){
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: `
      void main(){
        float h = gl_FragCoord.z * 1.6;
        gl_FragColor = vec4(exp(-11. * h), exp(-2.65 * h), 0., 1.);
      }
    `,
  });
  const mask = new THREE.WebGLRenderTarget(512, 768);
  const horizontal = new THREE.WebGLRenderTarget(512, 768, { depthBuffer: false });
  const result = new THREE.WebGLRenderTarget(512, 768, { depthBuffer: false });
  const blur = new THREE.ShaderMaterial({
    uniforms: { inputMask: { value: null }, direction: { value: new THREE.Vector2() } },
    depthTest: false,
    vertexShader: `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }
    `,
    fragmentShader: `
      varying vec2 vUv;
      uniform sampler2D inputMask;
      uniform vec2 direction;
      void main() {
        vec2 shade = vec2(0.);
        float weights = 0.;
        for (int i=-9; i<=9; ++i) {
          float x = float(i);
          float weight = exp(-x*x*.056);
          vec2 offset = x * direction;
          shade.r += texture2D(inputMask, vUv + offset * .65).r * weight;
          shade.g += texture2D(inputMask, vUv + offset * 2.8).g * weight;
          weights += weight;
        }
        gl_FragColor = vec4(shade / weights, 0., 1.);
      }
    `,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), blur);
  quad.frustumCulled = false;
  function surface(world) {
    const material = new THREE.ShaderMaterial({
      uniforms: { mask: { value: result.texture } },
      transparent: true, depthWrite: false,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = vec2(uv.x, 1. - uv.y);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform sampler2D mask;
        void main() {
          vec2 shade = texture2D(mask, vUv).rg;
          gl_FragColor = vec4(0., 0., 0., dot(shade, vec2(.43, .49)));
        }
      `,
    });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(width, length), material);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = .001;
    ground.userData.shadowOnly = true;
    world.add(ground);
  }
  surface(room);
  surface(showcase);

  return world => {
    const previous = renderer.getRenderTarget();
    const refresh = renderer.shadowMap.needsUpdate;
    renderer.shadowMap.needsUpdate = false;
    world.overrideMaterial = height;
    try {
      renderer.setRenderTarget(mask);
      renderer.render(world, eye);
      blur.uniforms.inputMask.value = mask.texture;
      blur.uniforms.direction.value.set(1 / mask.width, 0);
      renderer.setRenderTarget(horizontal);
      renderer.render(quad, eye);
      blur.uniforms.inputMask.value = horizontal.texture;
      blur.uniforms.direction.value.set(0, 1 / mask.height);
      renderer.setRenderTarget(result);
      renderer.render(quad, eye);
    } finally {
      world.overrideMaterial = null;
      renderer.shadowMap.needsUpdate = refresh;
      renderer.setRenderTarget(previous);
    }
  };
}

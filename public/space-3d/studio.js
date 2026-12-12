import * as THREE from './vendor/three.module.min.js';

import { floorShadows } from './floor-shadows.js';

// The reflected room is intentionally simple. Its bright ceiling panels give
// steel, glass and screen bezels distinct highlights even off camera.
function makeEnvironment(renderer) {
  const box = new THREE.Scene();
  const shape = new THREE.BoxGeometry();
  function surface(x, y, z, w, h, d, color, power) {
    const material = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
    material.color.set(color).multiplyScalar(power);
    const panel = new THREE.Mesh(shape, material);
    panel.position.set(x, y, z);
    panel.scale.set(w, h, d);
    box.add(panel);
  }
  surface(0, 0, 0, 7, 3, 10.5, 0xeff4f8, .68);
  surface(0, -1.48, 0, 7, .02, 10.5, 0xc89f78, .8);
  for (const x of [-1.8, 0, 1.8]) {
    for (const z of [-3.6, -1.8, 0, 1.8, 3.6]) {
      surface(x, 1.46, z, .59, .02, .59, 0xf5faff, 9);
    }
  }
  for (const side of [-1, 1]) {
    surface(1.9 * side, 0, 5.18, 1.45, 2.2, .02, 0x968676, .32);
    surface(3.46 * side, -.8, 0, .02, 1.1, 4.8, 0x485258, .28);
  }
  surface(0, 0, -5.16, 3, 2.4, .02, 0xdfefff, 2.1);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(box, .02, .05, 20);
  pmrem.dispose();
  box.children.forEach(o => o.material.dispose());
  shape.dispose();
  return target;
}

function light(scene, closeup) {
  scene.add(new THREE.HemisphereLight(0xf4f9ff, 0xf9eee1, closeup ? 1.05 : .82));
  const key = new THREE.DirectionalLight(0xfffcf9, closeup ? 1.95 : .98);
  key.position.set(-3.4, 9, -4.8);
  key.castShadow = true;
  const span = closeup ? 3 : 6.8;
  Object.assign(key.shadow.camera, { left: -span, right: span, bottom: -span, top: span, near: .5, far: 23 });
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.normalBias = .007;
  key.shadow.bias = -.00022;
  key.shadow.radius = 4;
  key.shadow.intensity = .54;
  scene.add(key);
  if (closeup) {
    const rim = new THREE.DirectionalLight(0xe4f2ff, 1.8);
    rim.position.set(2, 3, 4);
    scene.add(rim);
    return;
  }
  // Pairs of diffused luminaires along the aisle.
  for (const z of [-3.6, 0, 3.6]) {
    for (const x of [-1.8, 1.8]) {
      const panel = new THREE.PointLight(0xeff7ff, 2.05, 6.6, 1.65);
      panel.position.set(x, 2.82, z);
      scene.add(panel);
    }
  }
}

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;

// Reconstruct view-space surfaces instead of rendering another normal buffer.
// Prefer the nearer derivative at silhouettes so a distant wall cannot cast a
// halo across a narrow cable. Samples stay within a real-world contact radius.
const occlusion = `
  varying vec2 vUv;
  uniform sampler2D depths;
  uniform mat4 unproject;
  uniform vec2 texel;
  uniform float projectionY;
  uniform bool orthographic;
  vec3 atPoint(vec2 uv) {
    uv = (floor(uv / texel) + .5) * texel;
    vec4 p = unproject * vec4(uv * 2. - 1., texture2D(depths, uv).x * 2. - 1., 1.);
    return p.xyz / p.w;
  }
  vec3 slope(vec3 p, vec2 offset) {
    vec3 plus = atPoint(vUv + offset) - p;
    vec3 minus = p - atPoint(vUv - offset);
    return abs(plus.z) < abs(minus.z) ? plus : minus;
  }
  void main() {
    vec3 p = atPoint(vUv);
    vec3 n = normalize(cross(slope(p, vec2(texel.x * 3., 0.)), slope(p, vec2(0., texel.y * 3.))));
    float radius = orthographic ? .48 : .36;
    float scale = .5 * projectionY / (orthographic ? 1. : -p.z);
    float size = clamp(radius * scale / texel.y, 6., 98.);
    float angle = 6.2831853 * fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584))));
    vec2 dir = vec2(cos(angle), sin(angle));
    float occ = 0.;
    for (int i = 0; i < 16; ++i) {
      float t = (float(i) + .6) / 16.;
      vec3 d = atPoint(vUv + dir * texel * (1. + size * t * t)) - p;
      float dist = max(.0001, length(d));
      occ += max(0., dot(n, d) / dist - .095) * max(0., 1. - dist / radius);
      dir = mat2(-.73737, .67549, -.67549, -.73737) * dir;
    }
    gl_FragColor = vec4(min(occ * .164, .72), 0., 0., 1.);
  }
`;

const finish = `
  varying vec2 vUv;
  uniform sampler2D colorBuffer;
  uniform sampler2D depths;
  uniform sampler2D contact;
  uniform vec2 texel;
  uniform float nearZ;
  uniform float farZ;
  uniform bool orthographic;
  uniform bool detailed;
  float distanceAt(vec2 uv) {
    float z = texture2D(depths, uv).r;
    return orthographic ? mix(nearZ, farZ, z) : nearZ * farZ / (farZ - z * (farZ - nearZ));
  }
  void main() {
    vec4 color = texture2D(colorBuffer, vUv);
    vec2 delta = vUv - .5;
    float dark = 0.;
    if (detailed && color.a > .01) {
      float z = distanceAt(vUv);
      float total = .0001;
      for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) {
        vec2 uv = vUv + vec2(float(x), float(y)) * texel * 1.35;
        float w = 1. / (1. + abs(z - distanceAt(uv)) * 145.);
        total += w;
        dark += texture2D(contact, uv).r * w;
      }
      dark /= total;
    }
    vec3 rgb = color.rgb * (1. - dark) * (1. - .33 * dot(delta, delta));
    gl_FragColor = vec4(rgb, color.a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createStudio(canvas, scene, showcase) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = .98;
  const hdr = renderer.extensions.has('EXT_color_buffer_float');
  const colorType = hdr ? THREE.HalfFloatType : THREE.UnsignedByteType;
  let environment = hdr ? makeEnvironment(renderer) : null;
  for (const world of [scene, showcase]) {
    world.environment = environment?.texture ?? null;
    world.environmentIntensity = .46;
    light(world, world === showcase);
  }
  const mobile = matchMedia('(pointer: coarse)').matches;
  const full = new THREE.WebGLRenderTarget(1, 1, {
    type: colorType, depthTexture: new THREE.DepthTexture(1, 1),
    samples: Math.min(mobile ? 2 : 4, renderer.capabilities.maxSamples),
  });
  const quick = new THREE.WebGLRenderTarget(1, 1, { type: colorType });
  const ao = new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false, format: THREE.RedFormat });
  const uniforms = {
    depths: { value: full.depthTexture }, colorBuffer: { value: full.texture },
    contact: { value: ao.texture }, unproject: { value: new THREE.Matrix4() },
    texel: { value: new THREE.Vector2() }, projectionY: { value: 0 },
    nearZ: { value: 0 }, farZ: { value: 0 },
    orthographic: { value: false }, detailed: { value: true },
  };
  const post = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const pass = fragmentShader => new THREE.ShaderMaterial({
    uniforms, vertexShader, fragmentShader, depthTest: false, depthWrite: false,
  });
  const contacts = pass(occlusion);
  const composite = pass(finish);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), composite);
  quad.frustumCulled = false;

  function resize(width, height) {
    // Bound multisample storage on large screens, and retain sharper mobile text.
    const pixelBudget = mobile ? 1050000 : 1850000;
    const ratio = Math.min(Math.max(1.15, devicePixelRatio), 2.25, Math.sqrt(pixelBudget / (width * height)));
    renderer.setDrawingBufferSize(width, height, ratio);
    full.setSize(canvas.width, canvas.height);
    ao.setSize(Math.ceil(canvas.width * .75), Math.ceil(canvas.height * .75));
    const preview = Math.min(1, Math.sqrt(530000 / (width * height)));
    quick.setSize(Math.round(width * preview), Math.round(height * preview));
  }

  const updateShadows = floorShadows(renderer, scene, showcase);
  function render(world, camera, detailed) {
    if (renderer.shadowMap.needsUpdate) updateShadows(world);
    const buffer = detailed ? full : quick;
    renderer.setRenderTarget(buffer);
    renderer.render(world, camera);
    uniforms.detailed.value = detailed;
    uniforms.colorBuffer.value = buffer.texture;
    if (detailed) {
      uniforms.nearZ.value = camera.near;
      uniforms.farZ.value = camera.far;
      uniforms.texel.value.set(1 / full.width, 1 / full.height);
      uniforms.unproject.value.copy(camera.projectionMatrixInverse);
      uniforms.projectionY.value = camera.projectionMatrix.elements[5];
      uniforms.orthographic.value = !!camera.isOrthographicCamera;
      quad.material = contacts;
      renderer.setRenderTarget(ao);
      renderer.render(quad, post);
    }
    quad.material = composite;
    renderer.setRenderTarget(null);
    renderer.render(quad, post);
  }
  function restore() {
    environment?.dispose();
    environment = hdr ? makeEnvironment(renderer) : null;
    scene.environment = showcase.environment = environment?.texture ?? null;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
  }
  return { renderer, resize, render, restore };
}

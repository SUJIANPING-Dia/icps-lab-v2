import * as THREE from './vendor/three.module.min.js';

// Model dimensions are in metres. Equipment builders share a palette and simple solids.
export function createEquipmentKit() {
  const palette = new Map();
  function mat(color, metalness = 0, roughness = .65) {
    if (color?.isMaterial) return color;
    const key = [color, metalness, roughness].join('/');
    if (!palette.has(key)) palette.set(key, new THREE.MeshStandardMaterial({ color, metalness, roughness }));
    return palette.get(key);
  }
  function mesh(parent, material, geometry, p) {
    const m = new THREE.Mesh(geometry, mat(material));
    m.position.set(...p);
    parent.add(m);
    return m;
  }
  function cylinder(parent, material, a, b, h, p, sides = 12) {
    return mesh(parent, material, new THREE.CylinderGeometry(a, b, h, sides), p);
  }
  return {
    mat, cylinder,
    box: (parent, material, size, p) => mesh(parent, material, new THREE.BoxGeometry(...size), p),
    ellipsoid(parent, material, radii, p) {
      const m = mesh(parent, material, new THREE.SphereGeometry(1, 20, 14), p);
      m.scale.set(...radii);
      return m;
    },
    rod(parent, material, a, b, r, sides = 8) {
      const delta = new THREE.Vector3(...b).sub(new THREE.Vector3(...a));
      const m = cylinder(parent, material, r, r, delta.length(), a.map((v, i) => (v + b[i]) / 2), sides);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.normalize());
      return m;
    },
  };
}

// A station is rigid, even when the furniture supporting it is moved. Batch the static
// parts in station-local space so all keyboard keys, wheels and tubing share draw calls.
export function batchEquipment(root) {
  root.updateWorldMatrix(true, true);
  const inverse = root.matrixWorld.clone().invert();
  const groups = new Map(), originals = [];
  root.traverse((m) => {
    if (!m.isMesh || Array.isArray(m.material)) return;
    const world = new THREE.Matrix4().multiplyMatrices(inverse, m.matrixWorld);
    const geom = m.geometry.clone().applyMatrix4(world);
    const position = geom.getAttribute('position');
    if (!geom.getAttribute('normal')) geom.computeVertexNormals();
    const norm = geom.getAttribute('normal'), uv = geom.getAttribute('uv');
    const color = geom.getAttribute('color');
    // Transparent surfaces retain independent depth sorting.
    const key = m.material.transparent ? m : m.material;
    if (!groups.has(key)) groups.set(key, { mat: m.material, p: [], n: [], uv: [], color: [], indices: [] });
    const group = groups.get(key);
    const start = group.p.length / 3;
    for (let i = 0; i < position.count; i++) {
      group.p.push(position.getX(i), position.getY(i), position.getZ(i));
      group.n.push(norm.getX(i), norm.getY(i), norm.getZ(i));
      group.uv.push(uv?.getX(i) ?? 0, uv?.getY(i) ?? 0);
      if (m.material.vertexColors) group.color.push(color?.getX(i) ?? 1, color?.getY(i) ?? 1, color?.getZ(i) ?? 1);
    }
    const indices = geom.getIndex();
    const mirrored = world.determinant() < 0;
    for (let i = 0, count = indices?.count ?? position.count; i < count; i += 3) {
      const a = i, b = i + (mirrored ? 2 : 1), c = i + (mirrored ? 1 : 2);
      group.indices.push(start + (indices?.getX(a) ?? a), start + (indices?.getX(b) ?? b), start + (indices?.getX(c) ?? c));
    }
    originals.push(m);
    geom.dispose();
  });
  for (const m of originals) m.removeFromParent();
  for (const group of groups.values()) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(group.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(group.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(group.uv, 2));
    if (group.color.length) g.setAttribute('color', new THREE.Float32BufferAttribute(group.color, 3));
    g.setIndex(group.indices);
    g.computeBoundingSphere();
    const m = new THREE.Mesh(g, group.mat);
    m.receiveShadow = !group.mat.transparent;
    m.castShadow = !group.mat.transparent;
    root.add(m);
  }
}

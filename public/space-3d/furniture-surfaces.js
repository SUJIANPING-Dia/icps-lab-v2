import * as THREE from './vendor/three.module.min.js';

export const halfTurn = Math.PI;
export const quarterTurn = Math.PI / 2;
export const tau = Math.PI * 2;

export function group(parent, name, x = 0, z = 0, yaw = 0) {
  const g = new THREE.Group();
  g.name = name;
  g.position.set(x, 0, z);
  g.rotation.y = yaw;
  parent.add(g);
  return g;
}

export function footprint(g, label, x0, z0, x1, z1, id) {
  const outline = [{ x:x0, z:z0 }, { x:x1, z:z0 }, { x:x1, z:z1 }, { x:x0, z:z1 }];
  g.userData.placement = { label, outline, id };
}

// Use metre-based texture coordinates on panels, including the cut edge of the board.
// Neighbouring cabinet doors get different slices of a continuous sheet of veneer.
function panelUV(geometry, x, y, z) {
  const { position, normal, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) {
    const side = Math.abs(normal.getX(i)) > .7;
    const top = Math.abs(normal.getY(i)) > .7;
    uv.setXY(i, side ? z + position.getZ(i) : x + position.getX(i),
      top ? z + position.getZ(i) : y + position.getY(i));
  }
}

export function solid(parent, material, geometry, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = !material.transparent;
  parent.add(mesh);
  return mesh;
}

export function box(parent, material, x, y, z, w, h, d) {
  const geometry = new THREE.BoxGeometry(w, h, d);
  if (material.map) panelUV(geometry, x, y, z);
  return solid(parent, material, geometry, x, y, z);
}

export function roundedRect(w, h, r, x = 0, y = 0) {
  const a = x - w / 2, b = y - h / 2, c = a + w, d = b + h;
  const shape = new THREE.Shape();
  shape.moveTo(a + r, b);
  shape.lineTo(c - r, b);
  shape.quadraticCurveTo(c, b, c, b + r);
  shape.lineTo(c, d - r);
  shape.quadraticCurveTo(c, d, c - r, d);
  shape.lineTo(a + r, d);
  shape.quadraticCurveTo(a, d, a, d - r);
  shape.lineTo(a, b + r);
  shape.quadraticCurveTo(a, b, a + r, b);
  return shape;
}

export function profile(parent, material, shape, x, y, z, depth, bevel = 0, curveSegments = 6) {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: depth - 2 * bevel, curveSegments,
    bevelEnabled: !!bevel, bevelSegments: 2, bevelThickness: bevel, bevelSize: bevel,
  });
  geometry.translate(0, 0, bevel - depth / 2);
  if (material.map) panelUV(geometry, x, y, z);
  return solid(parent, material, geometry, x, y, z);
}

export function panel(parent, material, x, y, z, w, h, depth, radius = .01, bevel = .002) {
  return profile(parent, material, roundedRect(w - 2 * bevel, h - 2 * bevel, radius - bevel),
    x, y, z, depth, bevel);
}

export function disc(parent, material, x, y, z, radius, height, top = radius) {
  return solid(parent, material, new THREE.CylinderGeometry(top, radius, height, 18), x, y, z);
}

export function rod(parent, material, start, end, radius) {
  const a = new THREE.Vector3(...start);
  const delta = new THREE.Vector3(...end).sub(a);
  const m = solid(parent, material, new THREE.CylinderGeometry(radius, radius, delta.length(), 8));
  m.position.copy(a).addScaledVector(delta, .5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), delta.normalize());
  return m;
}

export function tube(parent, material, points, radius, steps = 18, loop = false) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)), loop);
  return solid(parent, material, new THREE.TubeGeometry(curve, steps, radius, 7, loop));
}

// A sampled surface with shared vertices keeps soft linen, folded curtains and porcelain
// smooth. The default winding faces up for points sampled along X and then Z.
export function surface(parent, material, columns, rows, sample, reverse = false, w = 1, h = 1) {
  const vertices = [], faces = [], uv = [], colors = [];
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= columns; i++) {
      const u = i / columns, v = j / rows;
      const [x,y,z,shade=1] = sample(u,v,j);
      vertices.push(x,y,z);
      if (material.vertexColors) colors.push(shade,shade,shade);
      uv.push(u*w, v*h);
      if (i === columns || j === rows) continue;
      const a = j * (columns+1) + i, b = a + columns + 1;
      if (reverse) faces.push(a, a+1, b, a+1, b+1, b);
      else faces.push(a, b, a+1, a+1, b, b+1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  if (colors.length) geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(faces);
  geometry.computeVertexNormals();
  return solid(parent, material, geometry);
}

export function caster(parent, m, x, z, r, yaw = 0) {
  const hub = group(parent, 'Swivel caster', x, z, yaw);
  disc(hub, m.rubber, 0,r,0,r,.62*r).rotation.z = quarterTurn;
  disc(hub, m.steel, 0,r,0,.71*r,.66*r).rotation.z = quarterTurn;
  disc(hub, m.frame, 0,r,0,.37*r,.78*r).rotation.z = quarterTurn;
  disc(hub, m.dark, 0,r,0,.18*r,.86*r).rotation.z = quarterTurn;
  for (const side of [-1,1]) {
    rod(hub, m.steel, [side*r*.37,r,0], [side*r*.37,2.15*r,-.48*r], r*.119);
  }
  disc(hub, m.steel, 0,2.14*r,-.48*r,.51*r,.23*r);
  disc(hub, m.dark, 0,2.39*r,-.48*r,.36*r,.27*r);
}

// Small, deterministic seamless maps. A slow displacement of the grain produces
// growth rings and narrow grain lines along the cut, without downloading assets.
function pattern(size, oak) {
  let state = 357;
  const noise = () => (state = (state * 16807) % 2147483647) / 2147483647 - .5;
  const pixels = new Uint8Array(size * size * 4);
  for (let j = 0; j < size; j++) {
    const v = tau*j / size;
    for (let i = 0; i < size; i++) {
      const u = tau*i / size, k = 4*(j*size+i);
      let value;
      if (oak) {
        const a = u + .018 * Math.sin(6*u + v) + .018 * Math.cos(8*u - v) + .004 * Math.sin(19*u + 2*v);
        const lines = Math.sin(81*a + 3*Math.cos(11*a) + .17*Math.sin(2*v));
        value = 224 + 9*Math.cos(5*a) + 7*Math.sin(17*a) + 4*Math.cos(33*a)
          - 18*Math.pow(.5+.5*lines, 6) + 5*Math.sin(199*a) + 14*noise();
      } else {
        const weave = ((i+j) % 4 < 2 ? 1 : -1) * (j % 2 ? 1 : -1);
        value = 233 + 10 * weave + 23 * noise();
      }
      pixels[k] = pixels[k+1] = pixels[k+2] = Math.min(255,value);
      pixels[k+3] = 255;
    }
  }
  const tex = new THREE.DataTexture(pixels, size, size);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 4;
  tex.repeat.setScalar(oak ? .86 : 5);
  tex.needsUpdate = true;
  return tex;
}

export function finishes() {
  const grain = pattern(512, true), cloth = pattern(128, false);
  const veneer = grain.clone();
  veneer.rotation = quarterTurn;
  function paint(color, roughness = .64, metalness = 0) {
    return new THREE.MeshStandardMaterial({ color, roughness, metalness });
  }
  function textured(color, map, roughness, doubleSided = false) {
    return new THREE.MeshStandardMaterial({ color, map, roughness, vertexColors: map === cloth,
      bumpMap: map, bumpScale: map === cloth ? .005 : .007,
      side: doubleSided ? THREE.DoubleSide : THREE.FrontSide });
  }
  return {
    white:paint('#f3f1ea',.42), frame:paint('#dfded3',.51),
    teal:paint('#72afba',.42), edge:paint('#c5c4b8',.39,.14),
    shadow:paint('#787771'), interior:paint('#c7c2b9'),
    dark:paint('#232527',.44,.21), rubber:paint('#303032',.89),
    steel:paint('#b6b7b6',.36,.49), chrome:paint('#e2e4e2',.24,.72),
    gold:paint('#e3ac1a',.79), wrapped:paint('#a6acb8'),
    screen:paint('#182029',.21,.43), trim:paint('#8d867e',.51,.15),
    oak:textured('#bda991',grain,.68), crosscut:textured('#c4af95',veneer,.62),
    toe:paint('#89786a'), partition:textured('#a79e92',cloth,.95),
    amber:textured('#e7ab6b',veneer,.6), teak:textured('#a17a56',veneer,.63),
    walnut:paint('#ae8d70'), porcelain:paint('#f5f4ee',.25),
    sheet:textured('#b6d3e5',cloth,.92), linen:textured('#cbdcf5',cloth,.96),
    hem:paint('#9db8d1',.91), piping:paint('#dee8f5',.9),
    curtain:textured('#9ec383',cloth,.94,true), tie:paint('#89a974',.9),
  };
}

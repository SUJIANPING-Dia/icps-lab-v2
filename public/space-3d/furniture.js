import * as THREE from './vendor/three.module.min.js';

function matte(color, roughness = 0.78, metalness = 0) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function mesh(parent, geometry, material, x, y, z, shadow = true) {
  const item = new THREE.Mesh(geometry, material);
  item.position.set(x, y, z);
  item.castShadow = shadow;
  item.receiveShadow = true;
  parent.add(item);
  return item;
}

function box(parent, material, x, y, z, width, height, depth, shadow = true) {
  return mesh(parent, new THREE.BoxGeometry(width, height, depth), material, x, y, z, shadow);
}

function shapeExtrusion(shape, depth, bevel = 0) {
  return new THREE.ExtrudeGeometry(shape, {
    depth,
    curveSegments: 12,
    bevelEnabled: bevel > 0,
    bevelSegments: 2,
    bevelSize: bevel,
    bevelThickness: bevel,
  });
}

function roundedOutline(width, height, radius) {
  const left = -width / 2;
  const right = width / 2;
  const bottom = -height / 2;
  const top = height / 2;
  const r = Math.min(radius, width / 2, height / 2);
  const outline = new THREE.Shape();
  outline.moveTo(left + r, bottom);
  outline.lineTo(right - r, bottom);
  outline.quadraticCurveTo(right, bottom, right, bottom + r);
  outline.lineTo(right, top - r);
  outline.quadraticCurveTo(right, top, right - r, top);
  outline.lineTo(left + r, top);
  outline.quadraticCurveTo(left, top, left, top - r);
  outline.lineTo(left, bottom + r);
  outline.quadraticCurveTo(left, bottom, left + r, bottom);
  return outline;
}

function roundedPanel(parent, material, x, y, z, width, height, depth, radius) {
  const geometry = shapeExtrusion(roundedOutline(width, height, radius), depth);
  geometry.translate(0, 0, -depth / 2);
  return mesh(parent, geometry, material, x, y, z);
}

function planSlab(parent, material, outline, y, thickness, bevel = 0) {
  const item = mesh(parent, shapeExtrusion(outline, thickness, bevel), material, 0, y, 0);
  item.rotation.x = -Math.PI / 2;
  return item;
}

function cylinder(parent, material, x, y, z, bottom, top, height, shadow = true) {
  return mesh(parent, new THREE.CylinderGeometry(top, bottom, height, 24), material, x, y, z, shadow);
}

const Y_AXIS = new THREE.Vector3(0, 1, 0);

function rod(parent, material, start, end, radius) {
  const center = new THREE.Vector3(...start);
  const direction = new THREE.Vector3(...end).sub(center);
  center.addScaledVector(direction, 0.5);
  const item = mesh(
    parent, new THREE.CylinderGeometry(radius, radius, direction.length(), 8),
    material, center.x, center.y, center.z,
  );
  item.quaternion.setFromUnitVectors(Y_AXIS, direction.normalize());
  return item;
}

function bentTube(parent, material, coordinates, radius, segments = 18) {
  const path = new THREE.CatmullRomCurve3(coordinates.map((point) => new THREE.Vector3(...point)));
  return mesh(parent, new THREE.TubeGeometry(path, segments, radius, 7), material, 0, 0, 0);
}

function torus(parent, material, x, y, z, radius, tube) {
  return mesh(parent, new THREE.TorusGeometry(radius, tube, 7, 24), material, x, y, z);
}

function assembly(parent, name, x = 0, z = 0, angle = 0) {
  const item = new THREE.Group();
  item.name = name;
  item.position.set(x, 0, z);
  item.rotation.y = angle;
  parent.add(item);
  return item;
}

function rectangleOutline(minX, minZ, maxX, maxZ) {
  return [
    { x: minX, z: minZ }, { x: maxX, z: minZ },
    { x: maxX, z: maxZ }, { x: minX, z: maxZ },
  ];
}

function markPlacement(object, label, outline, options = {}) {
  object.userData.placement = { label, outline, ...options };
}

function texturedCanvas(w, h, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext('2d'));
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function seededNoise(state) {
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function cabinetWoodMaterial() {
  const random = seededNoise(118);
  const map = texturedCanvas(256, 256, (context) => {
    context.fillStyle = '#a39786';
    context.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 285; i++) {
      const x = random() * 256;
      const drift = (random() - 0.5) * 11;
      const start = random() * 300 - 192;
      const end = start + 80 + random() * 280;
      const opacity = (0.03 + random() * 0.21).toFixed(3);
      const tone = random() > 0.5 ? '58,45,35,' : '229,217,194,';
      context.strokeStyle = 'rgba(' + tone + opacity + ')';
      context.lineWidth = 0.35 + random() * 1.24;
      context.beginPath();
      context.moveTo(x, start);
      context.bezierCurveTo(x + drift, start + 47, x - drift, end - 70, x + drift / 2, end);
      context.stroke();
    }
  });
  return new THREE.MeshStandardMaterial({ map, roughness: 0.87 });
}

function fabricMaterial() {
  const random = seededNoise(259);
  const map = texturedCanvas(128, 128, (context) => {
    context.fillStyle = '#89817a';
    context.fillRect(0, 0, 128, 128);
    for (let y = 0; y < 128; y += 2) {
      for (let x = 0; x < 128; x += 2) {
        context.fillStyle = random() < 0.5 ? 'rgba(238,228,211,.065)' : 'rgba(40,35,30,.065)';
        context.fillRect(x, y, 1 + random(), 1);
      }
    }
  });
  return new THREE.MeshStandardMaterial({ map, roughness: 0.96 });
}

const counterPlan = {
  edge: 2.522,
  depth: 0.421,
  returnInside: 1.918,
  returnLength: 1.60,
  radius: 0.228,
};

function counterFootprint(inset = 0) {
  const left = 0.009 + inset;
  const edge = counterPlan.edge - inset;
  const front = -counterPlan.depth + inset;
  const rear = -inset;
  const returnInside = counterPlan.returnInside + inset;
  const returnEnd = counterPlan.returnLength - inset;
  const radius = counterPlan.radius - inset;
  const footprint = new THREE.Shape();
  footprint.moveTo(left, rear);
  footprint.lineTo(returnInside, rear);
  footprint.lineTo(returnInside, returnEnd);
  footprint.lineTo(edge - 0.035, returnEnd);
  footprint.quadraticCurveTo(edge, returnEnd, edge, returnEnd - 0.035);
  footprint.lineTo(edge, front + radius);
  footprint.quadraticCurveTo(edge, front, edge - radius, front);
  footprint.lineTo(left, front);
  footprint.closePath();
  return footprint;
}

function drawerRow(parent, colors, centerX, width, z, keyboardTray) {
  const { white, cabinetInterior, dark, silver } = colors;
  if (keyboardTray) {
    box(parent, cabinetInterior, centerX, 0.741, z + 0.177, width - 0.025, 0.131, 0.018);
    box(parent, white, centerX, 0.686, z + 0.08, width - 0.014, 0.038, 0.202);
    return;
  }
  roundedPanel(parent, white, centerX, 0.74, z, width - 0.014, 0.146, 0.025, 0.004);
  roundedPanel(parent, dark, centerX, 0.723, z - 0.016, 0.068, 0.029, 0.014, 0.004);
  const lock = cylinder(parent, silver, centerX, 0.777, z - 0.017, 0.009, 0.009, 0.007, false);
  lock.rotation.x = Math.PI / 2;
}

function cabinetDoor(parent, colors, centerX, width, handleSide, z) {
  const { white, dark } = colors;
  roundedPanel(parent, white, centerX, 0.405, z, width - 0.012, 0.492, 0.025, 0.004);
  torus(parent, dark, centerX + handleSide * (width / 2 - 0.064), 0.528, z - 0.019, 0.015, 0.004);
}

function makeCounter(parent, colors) {
  const counter = assembly(parent, 'Blue and white reception counter', 3.493, -1.291, Math.PI);
  const { white, laminate, blue, plinth, cabinetInterior, dark, cartonGreen } = colors;

  const points = counterFootprint().getPoints(12);
  if (points.at(-1).equals(points[0])) points.pop();
  const outline = points.map(({ x, y }) => ({ x, z: -y }));
  const corner = outline.findIndex(({ x, z }) => x === counterPlan.returnInside && z === 0);
  const front = outline.findIndex(({ z }) => z > 0);
  const divider = { x: counterPlan.edge, z: 0 };
  // The joined convex sections follow the countertop and leave the working side open.
  markPlacement(counter, '接待櫃臺', outline, {
    id: 'counter',
    parts: [
      [...outline.slice(0, corner + 1), divider, ...outline.slice(front)],
      [...outline.slice(corner, front), divider],
    ],
  });

  planSlab(counter, plinth, counterFootprint(0.009), 0.005, 0.062);
  planSlab(counter, white, counterFootprint(), 0.067, 0.101);

  const blueFace = new THREE.Shape();
  blueFace.moveTo(1.122, -0.374);
  blueFace.lineTo(2.29, -0.374);
  blueFace.quadraticCurveTo(2.475, -0.374, 2.475, -0.198);
  blueFace.lineTo(2.475, 0.035);
  blueFace.lineTo(2.517, 0.035);
  blueFace.lineTo(2.517, -0.192);
  blueFace.quadraticCurveTo(2.517, -0.419, 2.293, -0.419);
  blueFace.lineTo(1.122, -0.419);
  blueFace.closePath();
  planSlab(counter, blue, blueFace, 0.168, 0.664);

  box(counter, white, 0.579, 0.50, 0.381, 1.139, 0.665, 0.066);
  box(counter, cabinetInterior, 0.967, 0.477, 0.345, 1.892, 0.642, 0.024);
  box(counter, white, 2.227, 0.50, -0.792, 0.56, 0.66, 1.55);
  box(counter, white, 2.237, 0.50, 0.018, 0.566, 0.66, 0.032);

  const edges = [0.024, 0.396, 0.882, 1.427, 1.921];
  for (const edge of edges) {
    box(counter, white, edge, 0.481, 0.175, 0.024, 0.666, 0.351);
  }
  for (let i = 0; i < edges.length - 1; i++) {
    const width = edges[i + 1] - edges[i];
    const center = edges[i] + width / 2;
    drawerRow(counter, colors, center, width, 0.002, i === 1 || i === 2);
    if (i === 0) cabinetDoor(counter, colors, center, width, 1, 0.002);
  }

  const returnFace = assembly(counter, 'Return cabinet doors', counterPlan.returnInside, -0.018, Math.PI / 2);
  const returnWidths = [0.508, 0.508, 0.549];
  let edge = 0;
  for (let i = 0; i < returnWidths.length; i++) {
    const width = returnWidths[i];
    const center = edge + width / 2;
    drawerRow(returnFace, colors, center, width, 0.002, false);
    cabinetDoor(returnFace, colors, center, width, i === 1 ? 1 : -1, 0.002);
    edge += width;
  }

  planSlab(counter, laminate, counterFootprint(), 0.827, 0.047, 0.003);

  const highFace = new THREE.Shape();
  highFace.moveTo(0.010, 0.145);
  highFace.lineTo(1.675, 0.145);
  highFace.lineTo(1.479, 0.834);
  highFace.bezierCurveTo(1.429, 1.005, 1.395, 1.121, 1.196, 1.121);
  highFace.lineTo(0.010, 1.121);
  highFace.closePath();
  mesh(counter, shapeExtrusion(highFace, 0.054, 0.0035), laminate, 0, 0, 0.367);
  box(counter, laminate, 0.064, 0.642, 0.198, 0.106, 0.958, 0.378);

  for (const x of [0.53, 1.23]) {
    cylinder(counter, dark, x, 0.876, 0.241, 0.022, 0.022, 0.003, false);
    cylinder(counter, plinth, x, 0.878, 0.241, 0.016, 0.016, 0.003, false);
  }

  for (let i = 0; i < 2; i++) {
    const y = 0.907 + i * 0.062;
    box(counter, white, 2.23 - i * 0.008, y, -1.388, 0.122, 0.062, 0.15);
    box(counter, cartonGreen, 2.23 - i * 0.008, y - 0.016, -1.388, 0.123, 0.016, 0.151);
  }
}

function caster(parent, colors, x, z, radius = 0.035) {
  const wheel = cylinder(parent, colors.dark, x, radius, z, radius, radius, radius * 0.58);
  wheel.rotation.z = Math.PI / 2;
  box(parent, colors.steel, x + 0.018, radius * 1.49, z, 0.016, radius * 1.12, radius * 1.05);
}

function makeTelevision(parent, colors) {
  const tv = assembly(parent, 'Television and wheeled stand', 0.55, -4.62);
  markPlacement(tv, '移動電視', rectangleOutline(-0.857, -0.325, 0.857, 0.268), { id: 'tv' });
  const { dark, stand, screen, steel } = colors;
  roundedPanel(tv, stand, 0, 1.474, 0, 1.714, 0.985, 0.058, 0.013);
  roundedPanel(tv, screen, 0, 1.48, 0.031, 1.666, 0.926, 0.009, 0.007);
  box(tv, steel, 0, 1.003, 0.034, 1.642, 0.01, 0.008, false);
  box(tv, colors.indicator, 0.745, 1.004, 0.04, 0.012, 0.006, 0.002, false);

  for (const x of [-0.105, 0.105]) {
    rod(tv, stand, [x, 0.11, -0.073], [x, 1.41, -0.071], 0.026);
  }
  for (const y of [0.29, 0.79]) {
    box(tv, stand, 0, y, -0.073, 0.233, 0.048, 0.035);
  }
  roundedPanel(tv, stand, 0, 0.58, 0.065, 0.422, 0.289, 0.031, 0.038).rotation.x = -Math.PI / 2;

  for (const sign of [-1, 1]) {
    bentTube(tv, stand, [[0, 0.122, -0.103], [sign * 0.23, 0.11, 0.036], [sign * 0.346, 0.08, 0.23]], 0.029, 12);
    bentTube(tv, stand, [[0, 0.122, -0.103], [sign * 0.22, 0.102, -0.171], [sign * 0.322, 0.07, -0.29]], 0.025, 12);
    caster(tv, colors, sign * 0.346, 0.235, 0.032);
    caster(tv, colors, sign * 0.322, -0.29, 0.03);
  }
  bentTube(tv, dark, [[0.26, 1.07, -0.035], [0.20, 0.68, -0.121], [0.02, 0.34, -0.258], [-0.24, 0.012, -0.53]], 0.006, 20);
}

function partition(parent, colors, x, z, width, height, angle = 0) {
  const panel = assembly(parent, 'Fabric partition', x, z, angle);
  markPlacement(panel, '灰色隔板', rectangleOutline(-width / 2, -0.041, width / 2, 0.041));
  const { fabric, partitionEdge } = colors;
  box(panel, partitionEdge, 0, height / 2, 0, width, height, 0.075);
  box(panel, fabric, 0, height / 2, 0, width - 0.014, height - 0.014, 0.082);
}

function makeBed(parent, colors, z, id, label) {
  const bed = assembly(parent, 'Adjustable care bed', -2.376, z);
  bed.scale.set(0.948, 1, 1.071);
  markPlacement(bed, label, rectangleOutline(-1.054, -0.467, 1.054, 0.467), { id });
  const { steel, dark, bedFrame, bedPad, blanket, bedInset } = colors;
  box(bed, bedFrame, 0, 0.339, 0, 1.793, 0.096, 0.825);
  box(bed, steel, 0, 0.192, 0, 1.43, 0.054, 0.615);
  for (const x of [-0.803, 0.803]) {
    for (const z of [-0.36, 0.36]) {
      rod(bed, steel, [x, 0.095, z], [x * 0.75, 0.31, z], 0.027);
      caster(bed, colors, x, z, 0.051);
    }
  }
  for (const x of [-0.48, 0.48]) {
    rod(bed, steel, [x - 0.23, 0.224, 0.02], [x + 0.15, 0.43, 0.02], 0.027);
  }
  roundedPanel(bed, bedFrame, 0, 0.423, 0, 1.955, 0.895, 0.064, 0.057).rotation.x = -Math.PI / 2;
  roundedPanel(bed, bedPad, 0, 0.507, 0, 1.879, 0.819, 0.107, 0.068).rotation.x = -Math.PI / 2;
  roundedPanel(bed, bedPad, -0.69, 0.592, 0, 0.348, 0.613, 0.069, 0.088).rotation.x = -Math.PI / 2;
  roundedPanel(bed, blanket, 0.201, 0.572, 0.004, 1.196, 0.752, 0.025, 0.043).rotation.x = -Math.PI / 2;

  for (const end of [-1, 1]) {
    const x = end * 1.008;
    const headExtra = end === -1 ? 0.082 : 0;
    roundedPanel(bed, bedFrame, x, 0.569 + headExtra / 2, 0, 0.882, 0.29 + headExtra, 0.076, 0.059).rotation.y = Math.PI / 2;
    roundedPanel(bed, bedInset, x + end * 0.041, 0.56 + headExtra, 0, 0.64, 0.113, 0.009, 0.019).rotation.y = Math.PI / 2;
    roundedPanel(bed, dark, x + end * 0.042, 0.666 + headExtra, 0, 0.242, 0.035, 0.007, 0.017).rotation.y = Math.PI / 2;
  }
  for (const z of [-0.444, 0.444]) {
    bentTube(bed, bedFrame, [[-0.56, 0.41, z], [-0.6, 0.62, z], [-0.52, 0.673, z], [0.31, 0.673, z], [0.41, 0.607, z], [0.37, 0.419, z]], 0.023);
    rod(bed, bedFrame, [-0.53, 0.545, z], [0.38, 0.545, z], 0.017);
    for (const x of [-0.335, -0.07, 0.204]) {
      rod(bed, bedFrame, [x, 0.433, z], [x, 0.651, z], 0.014);
    }
  }
}

function makeWoodCabinet(parent, colors) {
  const cabinet = assembly(parent, 'Woodgrain storage cabinet', -2.37, 0.33);
  markPlacement(cabinet, '木紋矮櫃', rectangleOutline(-0.775, -0.225, 0.775, 0.225), { id: 'woodCabinet' });
  const { cabinetWood, cabinetToeKick } = colors;
  box(cabinet, cabinetToeKick, 0, 0.034, -0.008, 1.475, 0.065, 0.409);
  box(cabinet, cabinetWood, 0, 0.087, -0.007, 1.51, 0.046, 0.419);
  box(cabinet, cabinetWood, 0, 0.476, -0.201, 1.505, 0.748, 0.03);
  for (const x of [-0.742, -0.21, 0.21, 0.742]) {
    box(cabinet, cabinetWood, x, 0.476, 0, 0.026, 0.748, 0.42);
  }
  for (const y of [0.321, 0.578]) {
    box(cabinet, cabinetWood, 0, y, -0.008, 0.399, 0.022, 0.391);
  }
  for (const x of [-0.476, 0.476]) {
    box(cabinet, cabinetWood, x, 0.477, 0.211, 0.492, 0.725, 0.022);
  }
  box(cabinet, cabinetWood, 0, 0.87, 0, 1.55, 0.04, 0.45);
}

function gatheredCurtain(parent, material, x, z, angle, width) {
  const curtain = assembly(parent, 'Gathered privacy curtain', x, z, angle);
  markPlacement(curtain, '隱私簾', rectangleOutline(-width / 2, -0.047, width / 2, 0.047));
  const columns = 50;
  const rows = 8;
  const vertices = [];
  const faces = [];
  for (let row = 0; row <= rows; row++) {
    const v = row / rows;
    for (let col = 0; col <= columns; col++) {
      const u = col / columns;
      const fold = Math.sin(u * Math.PI * 15);
      vertices.push(
        (u - 0.5) * width * (0.88 + v * 0.12),
        2.85 - v * 2.39 + fold * 0.021 * v ** 4,
        0.036 * fold * (0.64 + 0.36 * v) + 0.011 * Math.sin(u * 15 + 6 * v),
      );
      if (row < rows && col < columns) {
        const i = row * (columns + 1) + col;
        const below = i + columns + 1;
        faces.push(i, below, i + 1, i + 1, below, below + 1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(faces);
  geometry.computeVertexNormals();
  mesh(curtain, geometry, material, 0, 0, 0);
}

function makePrivacyCurtain(parent, colors) {
  const area = assembly(parent, 'L-shaped bed privacy curtain');
  box(area, colors.track, -2.043, 2.878, 3.193, 2.902, 0.034, 0.029, false);
  box(area, colors.track, -0.592, 2.878, 4.024, 0.029, 0.034, 1.662, false);
  gatheredCurtain(area, colors.privacyCurtain, -3.118, 3.193, 0, 0.66);
  gatheredCurtain(area, colors.privacyCurtain, -0.592, 4.547, Math.PI / 2, 0.55);
}

function ovalBowl(parent, material, y, z, radius, depth, scaleZ) {
  const section = [
    [0, -1], [0.45, -1], [0.62, -0.92], [0.83, -0.69], [0.95, -0.39],
    [1, -0.12], [0.994, -0.026], [0.95, 0], [0.85, 0], [0.81, -0.07],
    [0.75, -0.37], [0.61, -0.6], [0.37, -0.76], [0, -0.79],
  ].map(([x, h]) => new THREE.Vector2(x * radius, h * depth));
  const bowl = mesh(parent, new THREE.LatheGeometry(section, 40), material, 0, y, z);
  bowl.scale.z = scaleZ;
}

function makeWashbasin(parent, colors) {
  const basin = assembly(parent, 'Bathroom washbasin', 1.32, 4.968);
  markPlacement(basin, '洗手盆', rectangleOutline(-0.324, -0.262, 0.324, 0.274));
  const { ceramic, chrome, silver } = colors;
  const rim = roundedOutline(0.64, 0.515, 0.058);
  const opening = new THREE.Path();
  opening.absellipse(0, 0.045, 0.220, 0.169, 0, 2 * Math.PI, true);
  rim.holes.push(opening);
  planSlab(basin, ceramic, rim, 0.827, 0.044, 0.004);
  ovalBowl(basin, ceramic, 0.872, -0.045, 0.245, 0.176, 0.815);
  cylinder(basin, silver, 0, 0.736, -0.045, 0.019, 0.019, 0.004, false);
  cylinder(basin, chrome, 0, 0.887, 0.168, 0.038, 0.032, 0.023);
  bentTube(basin, chrome, [[0, 0.894, 0.168], [0, 0.971, 0.167], [0, 0.994, 0.125], [0, 0.984, 0.042], [0, 0.959, 0.026]], 0.015, 18);
  box(basin, chrome, 0.055, 0.894, 0.157, 0.033, 0.014, 0.02);
  bentTube(basin, chrome, [[0, 0.708, -0.026], [0, 0.59, -0.022], [0, 0.555, 0.043], [0, 0.595, 0.27]], 0.022, 14);
}

function makeToilet(parent, colors) {
  const toilet = assembly(parent, 'Bathroom toilet', 3.149, 3.433, -Math.PI / 2);
  markPlacement(toilet, '馬桶', rectangleOutline(-0.199, -0.282, 0.199, 0.344));
  const { ceramic, chrome } = colors;
  cylinder(toilet, ceramic, 0, 0.118, 0.068, 0.148, 0.146, 0.233).scale.z = 1.43;
  ovalBowl(toilet, ceramic, 0.418, 0.071, 0.199, 0.243, 1.374);
  cylinder(toilet, colors.basinWater, 0, 0.252, 0.071, 0.076, 0.076, 0.004, false).scale.z = 1.374;
  roundedPanel(toilet, ceramic, 0, 0.552, -0.208, 0.358, 0.323, 0.138, 0.044);
  roundedPanel(toilet, ceramic, 0, 0.714, -0.207, 0.371, 0.149, 0.036, 0.038).rotation.x = -Math.PI / 2;
  cylinder(toilet, chrome, 0, 0.733, -0.207, 0.019, 0.019, 0.006, false);
}

export function buildFurniture() {
  const furniture = new THREE.Group();
  furniture.name = 'Room furniture';
  const colors = {
    white: matte('#eeeae3', 0.78),
    laminate: matte('#f4f1ec', 0.51),
    blue: matte('#5196af', 0.56),
    plinth: matte('#6e6d66', 0.66, 0.2),
    cabinetInterior: matte('#bdbab1'),
    cartonGreen: matte('#477354'),
    dark: matte('#1b1a19', 0.79),
    stand: matte('#212427', 0.56, 0.12),
    steel: matte('#a19e97', 0.43, 0.42),
    silver: matte('#77756f', 0.47, 0.6),
    screen: matte('#202328', 0.41, 0.2),
    indicator: matte('#9eab6c'),
    fabric: fabricMaterial(),
    partitionEdge: matte('#77716b'),
    bedFrame: matte('#d0d0c5', 0.46),
    bedPad: matte('#8eadc2', 0.72),
    blanket: matte('#6893af', 0.93),
    bedInset: matte('#ad8a5f', 0.67),
    cabinetWood: cabinetWoodMaterial(),
    cabinetToeKick: matte('#6d6253'),
    track: matte('#c6c5be', 0.62, 0.16),
    privacyCurtain: new THREE.MeshStandardMaterial({
      color: '#b5c1b1', roughness: 0.95, side: THREE.DoubleSide,
    }),
    ceramic: matte('#efeee7', 0.32),
    chrome: matte('#d1d0ca', 0.31, 0.65),
    basinWater: matte('#bdcfd1', 0.27),
  };

  makeCounter(furniture, colors);
  makeTelevision(furniture, colors);
  makeBed(furniture, colors, 4.239, 'farBed', '靠內側病床');
  makeBed(furniture, colors, 1.892, 'nearBed', '靠入口病床');
  makeWoodCabinet(furniture, colors);
  makePrivacyCurtain(furniture, colors);
  partition(furniture, colors, 0.233, 4.13, 2.276, 1.244, Math.PI / 2);
  partition(furniture, colors, 1.846, 1.788, 3.278, 1.244);
  makeWashbasin(furniture, colors);
  makeToilet(furniture, colors);
  return furniture;
}

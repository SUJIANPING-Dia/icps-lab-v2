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
  const { white, laminate, blue, plinth, cabinetInterior, dark } = colors;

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

// This black workstation is beside the TV in the reverse view, without an exhibit label.
function makeEntranceWorkbench(parent, colors) {
  const bench = assembly(parent, 'Black workstation by the entrance window', 2.42, -5.01);
  markPlacement(bench, '入口工作臺', rectangleOutline(-.93, -.205, .93, .205));
  const { stand, dark, screen, steel, silver, white } = colors;
  // Solid left cabinet; open rectangular frame and pale inset door on the right.
  box(bench, stand, -.686, .411, 0, .413, .68, .383);
  for (const x of [-.865, -.505, .495, .895]) {
    for (const z of [-.147, .147]) caster(bench, colors, x, z, .031);
  }
  box(bench, stand, .70, .39, 0, .444, .649, .39);
  box(bench, colors.cabinetInterior, .70, .371, .197, .396, .546, .012);
  box(bench, dark, .85, .596, .209, .020, .068, .012);
  box(bench, stand, .694, .725, 0, .473, .046, .404);
  box(bench, stand, -.14, .70, 0, 1.53, .079, .394);

  const hood = new THREE.Shape();
  hood.moveTo(-.894, .739);
  hood.lineTo(.493, .739);
  hood.lineTo(.493, 1.038);
  hood.lineTo(-.398, 1.038);
  hood.lineTo(-.894, .818);
  hood.closePath();
  mesh(bench, shapeExtrusion(hood, .365, .003), stand, 0, 0, -.184);
  for (const x of [-.409, .04, .442]) {
    box(bench, dark, x, .884, .184, .012, .269, .012);
  }
  box(bench, steel, .335, .908, .193, .037, .101, .010);
  box(bench, dark, .335, .907, .2, .008, .056, .006);
  roundedPanel(bench, stand, .526, 1.186, -.09, .489, .288, .030, .009);
  roundedPanel(bench, screen, .526, 1.186, -.072, .462, .259, .006, .004);
  box(bench, stand, .526, .920, -.12, .043, .392, .044);
  box(bench, dark, .526, .755, -.11, .181, .037, .13);
  // A white cylindrical device on a short swivel stand is visible on the sloping housing.
  cylinder(bench, white, -.399, 1.045, -.008, .040, .04, .012);
  rod(bench, silver, [-.399, 1.05, -.008], [-.399, 1.105, -.008], .010);
  cylinder(bench, white, -.399, 1.175, -.008, .023, .023, .142);
  // The tall wrapped flat panel stands against the wall, behind the right edge of the TV.
  const covered = assembly(parent, 'Wrapped panel behind television', 1.19, -5.157);
  markPlacement(covered, '展示板', rectangleOutline(-.236, -.035, .236, .068));
  roundedPanel(covered, colors.white, 0, .787, 0, .47, 1.475, .057, .021).rotation.x = -.043;
  box(covered, stand, 0, .042, .014, .469, .058, .105);
}

function makeCounterSeating(parent, colors) {
  function seat(name, x, z, yaw, padded) {
    const chair = assembly(parent, name, x, z, yaw);
    markPlacement(chair, '櫃檯座椅', rectangleOutline(-.216, -.23, .216, .231));
    const finish = padded ? colors.chairGold : colors.white;
    const frame = padded ? colors.stand : colors.white;
    const cushion = roundedPanel(chair, finish, 0, .442, 0, .402, .381, padded ? .067 : .031, .068);
    cushion.rotation.x = -Math.PI / 2;
    for (const side of [-1, 1]) {
      const x = side * .158;
      for (const z of [-.14, .14]) rod(chair, frame, [x * 1.19, .016, z * 1.34], [x, .433, z], .012);
      rod(chair, frame, [x, .424, -.143], [x, .744, -.208], .012);
    }
    if (padded) {
      const back = roundedPanel(chair, finish, 0, .761, -.203, .365, .234, .056, .080);
      back.rotation.x = -.095;
    } else {
      for (let i = 0; i < 5; i++) {
        roundedPanel(chair, finish, 0, .558 + i * .047, -.168 - i * .011, .373, .032, .023, .012);
      }
    }
  }
  seat('Yellow padded chair behind counter', 3.219, .135, -1.36, true);
  seat('White slatted chair behind counter', 2.603, -.072, -2.75, false);
  const board = assembly(parent, 'Stored panel against partition', 2.95, 1.632);
  markPlacement(board, '展示板', rectangleOutline(-.35, -.08, .35, .088));
  const boardFace = roundedPanel(board, colors.storedPanel, 0, .658, 0, .695, 1.318, .030, .010);
  boardFace.rotation.x = .113;
}

function partition(parent, colors, x, z, width, height, angle = 0) {
  const panel = assembly(parent, 'Fabric partition', x, z, angle);
  markPlacement(panel, '灰色隔板', rectangleOutline(-width / 2, -0.041, width / 2, 0.041));
  const { fabric, partitionEdge } = colors;
  box(panel, partitionEdge, 0, height / 2, 0, width, height, 0.075);
  box(panel, fabric, 0, height / 2, 0, width - 0.014, height - 0.014, 0.082);
}

function bedEndboard(bed, colors, end, brown) {
  const width = .89, height = end < 0 ? .43 : .395;
  const y = .435 + height / 2;
  const shape = roundedOutline(width, height, .057);
  for (const cx of [-.325, .325]) {
    const hole = new THREE.Path();
    const cy = height / 2 - .066, w = .071, h = .029, r = .014;
    hole.moveTo(cx - w + r, cy - h);
    hole.quadraticCurveTo(cx - w, cy - h, cx - w, cy - h + r);
    hole.lineTo(cx - w, cy + h - r);
    hole.quadraticCurveTo(cx - w, cy + h, cx - w + r, cy + h);
    hole.lineTo(cx + w - r, cy + h);
    hole.quadraticCurveTo(cx + w, cy + h, cx + w, cy + h - r);
    hole.lineTo(cx + w, cy - h + r);
    hole.quadraticCurveTo(cx + w, cy - h, cx + w - r, cy - h);
    hole.closePath();
    shape.holes.push(hole);
  }
  const depth = .046;
  const shell = shapeExtrusion(shape, depth, .005);
  shell.translate(0, 0, -depth / 2);
  mesh(bed, shell, brown ? colors.oakFrame : colors.bedFrame, end * 1.008, y, 0).rotation.y = Math.PI / 2;
  roundedPanel(bed, brown ? colors.deepWood : colors.bedInset,
    end * 1.008, y - .035, 0, .79, height * .45, depth + .016, .025).rotation.y = Math.PI / 2;
}

function bedding(bed, colors) {
  const pillow = new THREE.SphereGeometry(1, 28, 14);
  const positions = pillow.getAttribute('position');
  const soften = (n, power) => Math.sign(n) * Math.abs(n) ** power;
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), y = positions.getY(i), z = positions.getZ(i);
    positions.setXYZ(i, .199 * soften(x, .5),
      .075 * soften(y, .82) + .003 * Math.sin(15 * z + 6 * x) * (1 - y * y),
      .338 * soften(z, .45));
  }
  pillow.computeVertexNormals();
  mesh(bed, pillow, colors.pillow, -.735, .641, 0).rotation.z = -.14;
  // A folded sheet sits at the foot of each bed. Leave the rest of the mattress exposed.
  for (let layer = 0; layer < 3; layer++) {
    const sheet = roundedPanel(bed, colors.blanket, .687 - layer * .007, .576 + layer * .009,
      .012 + layer * .006, .389 - layer * .016, .717 - layer * .008, .015, .023);
    sheet.rotation.x = -Math.PI / 2;
    sheet.rotation.z = .015 * (layer - 1);
  }
}

function makeBed(parent, colors, z, id, label) {
  const bed = assembly(parent, 'Adjustable care bed', -2.376, z);
  bed.scale.set(0.948, 1, 1.071);
  markPlacement(bed, label, rectangleOutline(-1.054, -0.467, 1.054, 0.467), { id });
  const { steel, bedFrame, bedPad } = colors;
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
  bedding(bed, colors);
  for (const end of [-1, 1]) bedEndboard(bed, colors, end, id === 'farBed');
  for (const side of [-.433, .433]) {
    rod(bed, steel, [-.82, .473, side], [.82, .473, side], .019);
    for (const x of [-.64, -.10, .54]) {
      rod(bed, bedFrame, [x - .045, .39, side], [x + .042, .471, side], .015);
    }
  }
}

function makeWoodCabinet(parent, colors) {
  // Keep the published layout's pivot. The blue cart shares this assembly along
  // the wall; allow its full photographed width beside the wooden desktop.
  const station = assembly(parent, 'Woodgrain storage cabinet', -2.37, 0.33);
  markPlacement(station, '木紋矮櫃', rectangleOutline(-1.092, -.275, .975, .225), { id: 'woodCabinet' });
  const cabinet = assembly(station, 'Cabinet body', .20);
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
  const rows = 24;
  const vertices = [];
  const faces = [];
  for (let row = 0; row <= rows; row++) {
    const v = row / rows;
    for (let col = 0; col <= columns; col++) {
      const u = col / columns;
      const fold = Math.sin(u * Math.PI * 15);
      const gather = 1 - .47 * Math.exp(-((v - .54) ** 2) / .027);
      vertices.push(
        (u - 0.5) * width * gather,
        2.85 - v * 2.57 + fold * 0.019 * v ** 4,
        .039 * fold * gather + .008 * Math.sin(u * 15 + 6 * v),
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
  const tieback = cylinder(curtain, material, 0, 2.85 - .54 * 2.57, 0, width * .272, width * .272, .049);
  tieback.scale.z = .038 / (width * .272);
}

function makePrivacyCurtain(parent, colors) {
  const area = assembly(parent, 'L-shaped bed privacy curtain');
  box(area, colors.track, -2.043, 2.878, 3.193, 2.902, 0.034, 0.029, false);
  box(area, colors.track, -0.592, 2.878, 4.024, 0.029, 0.034, 1.662, false);
  gatheredCurtain(area, colors.privacyCurtain, -3.25, 3.193, 0, .39);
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
  const basin = assembly(parent, 'Bathroom washbasin', .565, 4.57, -Math.PI / 2);
  markPlacement(basin, '洗手盆', rectangleOutline(-0.324, -0.262, 0.324, 0.274));
  const { ceramic, dark, silver } = colors;
  const rim = roundedOutline(0.64, 0.515, 0.058);
  const opening = new THREE.Path();
  opening.absellipse(0, 0.045, 0.220, 0.169, 0, 2 * Math.PI, true);
  rim.holes.push(opening);
  planSlab(basin, ceramic, rim, 0.827, 0.044, 0.004);
  ovalBowl(basin, ceramic, 0.872, -0.045, 0.245, 0.176, 0.815);
  cylinder(basin, silver, 0, 0.736, -0.045, 0.019, 0.019, 0.004, false);
  cylinder(basin, dark, 0, .968, .168, .018, .018, .194);
  box(basin, dark, 0, 1.014, .099, .027, .025, .148);
  for (const x of [-.29, .29]) {
    for (const z of [-.222, .222]) box(basin, dark, x, .416, z, .023, .83, .023);
    box(basin, dark, x, .09, 0, .023, .023, .455);
  }
  box(basin, dark, 0, .09, .222, .601, .023, .023);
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
    dark: matte('#1b1a19', 0.79),
    stand: matte('#212427', 0.56, 0.12),
    chairGold: matte('#d5a51e', .85),
    storedPanel: matte('#a5aab5', .75),
    steel: matte('#a19e97', 0.43, 0.42),
    silver: matte('#77756f', 0.47, 0.6),
    screen: matte('#202328', 0.41, 0.2),
    indicator: matte('#9eab6c'),
    fabric: fabricMaterial(),
    partitionEdge: matte('#77716b'),
    bedFrame: matte('#d0d0c5', 0.46),
    bedPad: matte('#9eb9c8', 0.81),
    pillow: matte('#a5c1d6', 0.94),
    blanket: matte('#b3c3e0', 0.93),
    bedInset: matte('#d69b5c', 0.67),
    oakFrame: matte('#b89977', .71),
    deepWood: matte('#94714e', .7),
    cabinetWood: cabinetWoodMaterial(),
    cabinetToeKick: matte('#6d6253'),
    track: matte('#c6c5be', 0.62, 0.16),
    privacyCurtain: new THREE.MeshStandardMaterial({
      color: '#90b775', roughness: 0.95, side: THREE.DoubleSide,
    }),
    ceramic: matte('#efeee7', 0.32),
    chrome: matte('#d1d0ca', 0.31, 0.65),
    basinWater: matte('#bdcfd1', 0.27),
  };

  makeCounter(furniture, colors);
  makeTelevision(furniture, colors);
  makeEntranceWorkbench(furniture, colors);
  makeCounterSeating(furniture, colors);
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

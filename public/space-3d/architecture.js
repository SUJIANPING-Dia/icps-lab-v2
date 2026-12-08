import * as THREE from './vendor/three.module.min.js';

const WIDTH = 7;
const DEPTH = 10.55;
const HEIGHT = 2.92;
const THICKNESS = .13;
const BED_WALL_COLUMN = { z: .90, width: .34, depth: .235 };
const ENTRY_DOOR = { x: -2.155, width: 1.70, bottom: 0, top: 2.12 };
const ENTRY_WINDOW = { x: 1.06, width: 2.38, bottom: .91, top: 2.50 };
const REAR_WINDOWS = [
  { x: -2.47, width: 1.36, bottom: .93, top: 2.27 },
  { x: 2.54, width: 1.36, bottom: .93, top: 2.27 },
];

const standard = (color, roughness = .86, metalness = 0) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });

function box(parent, size, position, material) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.position.set(...position);
  parent.add(mesh);
  return mesh;
}

function seededRandom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function canvasTexture(width, height, paint) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  paint(canvas.getContext('2d'), width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function woodFloorTexture() {
  return canvasTexture(1408, 2110, (ctx, imageWidth, imageHeight) => {
    // Boards run across the room in the entrance and reverse views.
    ctx.translate(imageWidth, 0);
    ctx.rotate(Math.PI / 2);
    const width = imageHeight, height = imageWidth;
    const random = seededRandom(167143);
    const plankWidth = 32;
    ctx.fillStyle = '#a38360';
    ctx.fillRect(0, 0, width, height);

    for (let x = 0; x < width; x += plankWidth) {
      for (let y = -random() * 240; y < height;) {
        const length = 190 + random() * 126;
        const hue = 32 + random() * 4;
        const saturation = 25 + random() * 6;
        const lightness = 52 + random() * 4;
        const grain = ctx.createLinearGradient(x, 0, x + plankWidth, 0);
        grain.addColorStop(0, 'hsl(' + hue + ' ' + saturation + '% ' + (lightness - 2) + '%)');
        grain.addColorStop(.38, 'hsl(' + hue + ' ' + saturation + '% ' + (lightness + 2) + '%)');
        grain.addColorStop(1, 'hsl(' + hue + ' ' + saturation + '% ' + lightness + '%)');
        ctx.fillStyle = grain;
        ctx.fillRect(x + .6, y + .7, plankWidth - .7, length - .75);

        ctx.save();
        ctx.beginPath();
        ctx.rect(x + .7, y + .9, plankWidth - 1, length - 1.2);
        ctx.clip();
        for (let fiber = 0; fiber < 34; fiber++) {
          const startX = x + random() * plankWidth;
          const startY = y - 15 + random() * length;
          const drift = (random() - .5) * 4;
          const run = 22 + random() * 128;
          ctx.strokeStyle = fiber % 4 === 0 ? 'rgba(255,235,201,.16)' : 'rgba(88,57,35,.14)';
          ctx.lineWidth = .35 + random() * .7;
          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.bezierCurveTo(startX + drift, startY + run * .34, startX - drift, startY + run * .73,
            startX + drift * .5, startY + run);
          ctx.stroke();
        }
        if (random() < .23) {
          const knotX = x + 8 + random() * 16;
          const knotY = y + 22 + random() * (length - 44);
          for (let line = 1; line <= 5; line++) {
            ctx.strokeStyle = 'rgba(102,68,42,.14)';
            ctx.lineWidth = .65;
            ctx.beginPath();
            ctx.moveTo(knotX, knotY - line * 4.7);
            ctx.bezierCurveTo(knotX - line * 1.5, knotY - line * 3.7, knotX - line * .85, knotY + line * 2.3,
              knotX + 1, knotY + line * 6.3);
            ctx.bezierCurveTo(knotX + line * 1.6, knotY + line * 1.4, knotX + line * 1.25, knotY - line * 3.1,
              knotX, knotY - line * 4.7);
            ctx.stroke();
          }
        }
        ctx.restore();
        y += length;
      }
    }
  });
}

// The stone finish ends at the two fabric dividers, including across the open passage.
function washroomFloor(fixed) {
  const lowX = .233, lowZ = 1.788;
  const w = WIDTH / 2 - lowX, d = DEPTH / 2 - lowZ;
  const stone = canvasTexture(448, 480, (ctx, width, height) => {
    const random = seededRandom(2113);
    const field = Float32Array.from({ length: 128 * 128 }, random);
    const sample = (x, y) => {
      const ix = Math.floor(x), iy = Math.floor(y);
      const tx = x - ix, ty = y - iy;
      const u = tx * tx * (3 - 2 * tx), v = ty * ty * (3 - 2 * ty);
      const i = ((iy & 127) << 7) + (ix & 127);
      const j = ((iy & 127) << 7) + ((ix + 1) & 127);
      return (field[i] * (1 - u) + field[j] * u) * (1 - v)
        + (field[(i + 128) & 16383] * (1 - u) + field[(j + 128) & 16383] * u) * v;
    };
    const pixels = ctx.createImageData(width, height);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const cloud = sample(x * .036, y * .036);
        const warp = .62 * sample(x * .018 + 3, y * .019 + 8) + .22 * cloud
          + .16 * sample(x * .12, y * .12);
        const ridge = Math.abs(sample(x * .042 + warp * 3.5, y * .017 + warp * 2 + x * .016) - .54);
        const grain = 208 + cloud * 13 + random() * 3 - 20 * Math.exp(-ridge * 25);
        const index = (y * width + x) * 4;
        pixels.data[index] = grain - 3;
        pixels.data[index + 1] = grain;
        pixels.data[index + 2] = grain + 1;
        pixels.data[index + 3] = 255;
      }
    }
    ctx.putImageData(pixels, 0, 0);
    ctx.lineWidth = .65;
    ctx.strokeStyle = 'rgba(108,117,116,.22)';
    ctx.beginPath();
    for (let x = 0; x < width; x += width * .6 / w) {
      ctx.moveTo(x, 0); ctx.lineTo(x, height);
    }
    for (let y = 0; y < height; y += height * .6 / d) {
      ctx.moveTo(0, y); ctx.lineTo(width, y);
    }
    ctx.stroke();
  });
  const tile = new THREE.Mesh(new THREE.PlaneGeometry(w, d),
    new THREE.MeshStandardMaterial({ map: stone, roughness: .64, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
  tile.rotation.x = -Math.PI / 2;
  tile.position.set(lowX + w / 2, .003, lowZ + d / 2);
  tile.receiveShadow = true;
  fixed.add(tile);
}

function floor(fixed) {
  box(fixed, [WIDTH + 2 * THICKNESS, .145, DEPTH + 2 * THICKNESS], [0, -.078, 0], standard(0x8f8a80));
  const finish = new THREE.MeshStandardMaterial({ map: woodFloorTexture(), roughness: .78 });
  const parquet = new THREE.Mesh(new THREE.PlaneGeometry(WIDTH, DEPTH), finish);
  parquet.rotation.x = -Math.PI / 2;
  parquet.receiveShadow = true;
  fixed.add(parquet);
  washroomFloor(fixed);
}

function curtain(parent, center, width, top, bottom, z, inward) {
  const textile = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 1,
    side: THREE.DoubleSide,
  });
  const folds = Math.round(width / .112);
  const columns = folds * 8;
  const rows = 14;
  const color = new THREE.Color(0x918673);
  const points = [];
  const colors = [];
  const triangles = [];

  for (let row = 0; row <= rows; row++) {
    const v = row / rows;
    for (let col = 0; col <= columns; col++) {
      const u = col / columns;
      const phase = 2 * Math.PI * folds * u + .16 * Math.sin(17 * u + 5 * v);
      const pleat = Math.cos(phase);
      const unfold = 1 - .47 * Math.pow(v, 10);
      const x = center + width * (u - .5) * (.995 + .005 * Math.sin(Math.PI * v));
      const y = bottom + v * (top - bottom) + .012 * (1 - v) ** 5 * Math.sin(phase);
      const depth = .075 + .031 * unfold * pleat + .007 * Math.sin(7 * u + v * 2);
      points.push(x, y, z + inward * depth);
      const shade = .87 + .13 * (pleat * .5 + .5) + .03 * Math.sin(25 * u);
      colors.push(color.r * shade, color.g * shade, color.b * shade);

      if (row < rows && col < columns) {
        const a = row * (columns + 1) + col;
        const b = a + columns + 1;
        triangles.push(a, a + 1, b, a + 1, b + 1, b);
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(triangles);
  geometry.computeVertexNormals();
  parent.add(new THREE.Mesh(geometry, textile));

  box(parent, [width + .065, .024, .067], [center, top + .004, z + inward * .050], standard(0xa69f90));
}

function outlet(parent, x, y, z, angle, accent = false) {
  const hardware = new THREE.Group();
  hardware.position.set(x, y, z);
  hardware.rotation.y = angle;
  parent.add(hardware);

  box(hardware, [.133, .073, .014], [0, 0, .009], standard(0xdedbd3));
  if (accent) {
    box(hardware, [.087, .032, .003], [0, 0, .018], standard(0x8a2e29));
  } else {
    const contact = standard(0x5d5c55);
    box(hardware, [.006, .014, .003], [-.025, .004, .017], contact);
    box(hardware, [.006, .014, .003], [.025, .004, .017], contact);
    box(hardware, [.009, .006, .003], [0, -.013, .017], contact);
  }
}

function indoorColumn(parent, x, z, angle, width, depth, material, baseboard) {
  const column = new THREE.Group();
  column.position.set(x, 0, z);
  column.rotation.y = angle;
  parent.add(column);
  box(column, [width, HEIGHT, depth + .002], [0, HEIGHT / 2, depth / 2], material);
  box(column, [width + .026, .088, .014], [0, .044, depth + .007], baseboard);
  for (const end of [-1, 1]) {
    box(column, [.014, .088, depth], [end * (width / 2 + .007), .044, depth / 2], baseboard);
  }
}

function endWall(group, inward, openings, wall, trim) {
  const z = -inward * DEPTH / 2;
  function segment(left, right, bottom, top) {
    const x = (left + right) / 2;
    box(group, [right - left, top - bottom, THICKNESS], [x, (bottom + top) / 2, z - inward * THICKNESS / 2], wall);
    if (bottom === 0) {
      box(group, [right - left, .088, .017], [x, .044, z + inward * .009], trim);
    }
  }

  let start = -WIDTH / 2;
  for (const { x, width, bottom, top } of openings) {
    const left = x - width / 2;
    const right = x + width / 2;
    segment(start, left, 0, HEIGHT);
    if (bottom > 0) segment(left, right, 0, bottom);
    segment(left, right, top, HEIGHT);
    start = right;
  }
  segment(start, WIDTH / 2, 0, HEIGHT);
}

function addWindow(group, { x, width, bottom, top }, inward, frame, glass) {
  const z = -inward * (DEPTH / 2 + THICKNESS * .45);
  const height = top - bottom;
  const middle = (top + bottom) / 2;
  const rail = .035;
  box(group, [width - rail, height - rail, .012], [x, middle, z], glass);
  for (const y of [bottom + rail / 2, top - rail / 2]) {
    box(group, [width, rail, .065], [x, y, z], frame);
  }
  for (const line of [x - (width - rail) / 2, x, x + (width - rail) / 2]) {
    box(group, [rail, height - 2 * rail, .056], [line, middle, z], frame);
  }
}

function doorway(group) {
  const { x, width, top } = ENTRY_DOOR;
  const z = -DEPTH / 2;
  const wallCenterZ = z - THICKNESS / 2;

  const frame = standard(0x65665c, .58, .18);
  for (const side of [-1, 1]) {
    box(group, [.033, top, .166], [x + side * (width / 2 - .015), top / 2, wallCenterZ], frame);
  }
  box(group, [width, .032, .166], [x, top - .016, wallCenterZ], frame);
  box(group, [width - .05, .026, .26], [x, -.009, z - .063], standard(0x94948a, .84));

  const leafWidth = width / 2 - .046;
  const leafHeight = top - .061;
  const leaf = standard(0x888c83, .6, .14);
  const handle = standard(0x88857c, .31, .55);
  for (const side of [-1, 1]) {
    const hinge = new THREE.Group();
    hinge.position.set(x + side * (width / 2 - .041), 0, z + .013);
    group.add(hinge);
    box(hinge, [leafWidth, leafHeight, .046], [-side * leafWidth / 2, leafHeight / 2 + .016, 0], leaf);
    for (const facing of [-1, 1]) {
      box(hinge, [.044, .145, .016], [-side * (leafWidth - .080), .985, facing * .025], frame);
      box(hinge, [.115, .022, .043], [-side * (leafWidth - .104), .996, facing * .049], handle);
    }
  }
}

function airConditioner(group, x) {
  const unit = new THREE.Group();
  unit.position.set(x, 2.51, DEPTH / 2);
  unit.rotation.y = Math.PI;
  group.add(unit);

  const plastic = standard(0xf2f0e7, .57);
  const edge = standard(0xc3c2b7, .68);
  const dark = standard(0x575b56, .8);
  const width = 1.09;
  const height = .274;
  const radius = .034;
  const outline = new THREE.Shape();
  const l = -width / 2;
  const r = width / 2;
  const b = -height / 2;
  const t = height / 2;
  outline.moveTo(l + radius, b);
  outline.lineTo(r - radius, b);
  outline.quadraticCurveTo(r, b, r, b + radius);
  outline.lineTo(r, t - radius);
  outline.quadraticCurveTo(r, t, r - radius, t);
  outline.lineTo(l + radius, t);
  outline.quadraticCurveTo(l, t, l, t - radius);
  outline.lineTo(l, b + radius);
  outline.quadraticCurveTo(l, b, l + radius, b);
  const cover = new THREE.Mesh(new THREE.ExtrudeGeometry(outline, {
    depth: .135, bevelEnabled: true, bevelSegments: 3, bevelSize: .014, bevelThickness: .014, curveSegments: 4,
  }), plastic);
  cover.position.z = .02;
  unit.add(cover);
  box(unit, [1.035, .037, .010], [0, -.077, .171], dark);
  box(unit, [1.027, .019, .014], [0, -.082, .175], edge);
  box(unit, [.049, .018, .004], [.422, -.020, .171], edge);
  box(unit, [.012, .007, .005], [.422, -.02, .175], standard(0x749582));
}

function roofPanelTexture() {
  return canvasTexture(256, 256, (ctx, width, height) => {
    const random = seededRandom(7819);
    ctx.fillStyle = '#eae7df';
    ctx.fillRect(0, 0, width, height);
    for (let dot = 0; dot < 6600; dot++) {
      const alpha = .025 + random() * .13;
      ctx.fillStyle = 'rgba(117,106,91,' + alpha + ')';
      ctx.fillRect(random() * width, random() * height, .7 + random(), .4 + random() * .7);
    }
  });
}

function gridRails(group, rail) {
  function railsAt(length) {
    const count = Math.floor(length / .6);
    const inner = Array.from({ length: count + 1 }, (_, index) => (index - count / 2) * .6);
    return [-length / 2, ...inner, length / 2];
  }
  const xLines = railsAt(WIDTH);
  const zLines = railsAt(DEPTH);
  const strips = new THREE.InstancedMesh(new THREE.BoxGeometry(1, .013, 1), rail, xLines.length + zLines.length);
  const dummy = new THREE.Object3D();
  let index = 0;
  for (const x of xLines) {
    dummy.position.set(x, HEIGHT - .004, 0);
    dummy.scale.set(.022, 1, DEPTH);
    dummy.updateMatrix();
    strips.setMatrixAt(index++, dummy.matrix);
  }
  for (const z of zLines) {
    dummy.position.set(0, HEIGHT - .004, z);
    dummy.scale.set(WIDTH, 1, .022);
    dummy.updateMatrix();
    strips.setMatrixAt(index++, dummy.matrix);
  }
  group.add(strips);
}

function lightFixtureTexture() {
  return canvasTexture(192, 192, (ctx, width, height) => {
    ctx.fillStyle = '#b4bbb7';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#e2e7e2';
    ctx.fillRect(5, 5, width - 10, height - 10);
    for (let row = 0; row < 4; row++) {
      const y = 13 + row * 43;
      const tint = ctx.createLinearGradient(0, y, 0, y + 36);
      tint.addColorStop(0, '#a3b0ad');
      tint.addColorStop(.28, '#e0e9e7');
      tint.addColorStop(.46, '#fcfffd');
      tint.addColorStop(.72, '#f8fffd');
      tint.addColorStop(1, '#b6c2bc');
      ctx.fillStyle = tint;
      ctx.fillRect(10, y, width - 20, 36);
    }
    ctx.fillStyle = 'rgba(137,155,149,.63)';
    for (let x = 21; x < width - 10; x += 25) ctx.fillRect(x, 8, 2, height - 16);
  });
}

function addCeilingFan(roof, x, z, yaw, materials) {
  const fan = new THREE.Group();
  roof.add(fan);
  fan.position.set(x, 0, z);
  fan.rotation.y = yaw;

  function round(top, bottom, height, y, material) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(top, bottom, height, 20), material);
    mesh.position.y = y;
    fan.add(mesh);
  }

  const { brass, blade, chain } = materials;
  round(.093, .065, .054, 2.885, brass);
  round(.014, .014, .19, 2.767, brass);
  round(.053, .122, .075, 2.650, brass);
  round(.129, .129, .071, 2.583, brass);
  round(.122, .067, .060, 2.519, brass);
  round(.044, .027, .039, 2.475, brass);

  const shape = new THREE.Shape();
  shape.moveTo(.105, -.037);
  shape.lineTo(.30, -.071);
  shape.lineTo(.625, -.077);
  shape.quadraticCurveTo(.727, -.067, .733, .01);
  shape.quadraticCurveTo(.722, .086, .616, .089);
  shape.lineTo(.278, .057);
  shape.lineTo(.105, .033);
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: .015, bevelEnabled: true, bevelSegments: 1, bevelSize: .005, bevelThickness: .004, curveSegments: 5,
  });
  geometry.rotateX(-Math.PI / 2);
  for (let bladeIndex = 0; bladeIndex < 4; bladeIndex++) {
    const arm = new THREE.Mesh(geometry, blade);
    arm.rotation.y = bladeIndex * Math.PI / 2;
    arm.position.y = 2.562;
    fan.add(arm);
  }
  const pull = new THREE.Mesh(new THREE.CylinderGeometry(.0018, .0018, .47, 8), chain);
  pull.position.set(.031, 2.229, .025);
  fan.add(pull);
  const tab = new THREE.Mesh(new THREE.SphereGeometry(.011, 8, 6), brass);
  tab.scale.y = 1.7;
  tab.position.set(.031, 1.99, .025);
  fan.add(tab);
}

function ceiling(roof) {
  const tileTexture = roofPanelTexture();
  tileTexture.wrapS = tileTexture.wrapT = THREE.RepeatWrapping;
  tileTexture.repeat.set(WIDTH / .6, DEPTH / .6);
  const tileMaterial = new THREE.MeshStandardMaterial({
    map: tileTexture, roughness: .98, emissive: 0xe7e8e4, emissiveIntensity: .14,
  });
  const tiledSoffit = new THREE.Mesh(new THREE.PlaneGeometry(WIDTH, DEPTH), tileMaterial);
  tiledSoffit.position.y = HEIGHT;
  tiledSoffit.rotation.x = Math.PI / 2;
  roof.add(tiledSoffit);
  box(roof, [WIDTH + 2 * THICKNESS, .085, DEPTH + 2 * THICKNESS], [0, HEIGHT + .052, 0], standard(0xd0cec5));
  gridRails(roof, standard(0xd4d2ca, .93));

  const fixtureFrame = standard(0xaab1aa, .51, .12);
  const fixtureTexture = lightFixtureTexture();
  const fixtureFace = new THREE.MeshStandardMaterial({
    map: fixtureTexture, emissiveMap: fixtureTexture, emissive: 0xc8dddd, emissiveIntensity: .38, roughness: .69,
  });
  const fixtureGeometry = new THREE.PlaneGeometry(.546, .546);
  fixtureGeometry.rotateX(Math.PI / 2);
  for (const x of [-1.8, 1.8]) {
    for (const z of [-3.6, -1.8, 0, 1.8, 3.6]) {
      box(roof, [.568, .019, .568], [x, HEIGHT - .018, z], fixtureFrame);
      const face = new THREE.Mesh(fixtureGeometry, fixtureFace);
      face.position.set(x, HEIGHT - .028, z);
      roof.add(face);
    }
  }

  const finish = {
    brass: standard(0x8c7144, .42, .52),
    blade: standard(0x836044, .66),
    chain: standard(0x5b5549, .5, .24),
  };
  addCeilingFan(roof, -.23, -3.17, .28, finish);
  addCeilingFan(roof, -.23, 0, .70, finish);
  addCeilingFan(roof, -.23, 3.17, .51, finish);
}

export function buildArchitecture() {
  const fixed = new THREE.Group();
  const roof = new THREE.Group();
  const walls = {
    east: new THREE.Group(),
    west: new THREE.Group(),
    entry: new THREE.Group(),
    rear: new THREE.Group(),
  };
  const plaster = standard(0xedede7);
  const trim = standard(0x252726, .75);

  floor(fixed);
  ceiling(roof);

  box(walls.east, [THICKNESS, HEIGHT, DEPTH + 2 * THICKNESS], [(WIDTH + THICKNESS) / 2, HEIGHT / 2, 0], plaster);
  box(walls.west, [THICKNESS, HEIGHT, DEPTH + 2 * THICKNESS], [-(WIDTH + THICKNESS) / 2, HEIGHT / 2, 0], plaster);
  box(walls.east, [.017, .088, DEPTH], [WIDTH / 2 - .009, .044, 0], trim);
  box(walls.west, [.017, .088, DEPTH], [-WIDTH / 2 + .009, .044, 0], trim);

  // The gray lower wall on the bed side stops at the projecting column near the cabinet.
  const cladStart = BED_WALL_COLUMN.z + BED_WALL_COLUMN.width / 2;
  const cladEnd = DEPTH / 2, cladLength = cladEnd - cladStart;
  box(walls.west, [.026, 1.025, cladLength], [-WIDTH / 2 + .014, .599, (cladStart + cladEnd) / 2], standard(0x938d84, .95));
  box(walls.west, [.033, .038, cladLength], [-WIDTH / 2 + .017, 1.112, (cladStart + cladEnd) / 2], standard(0x817c72));

  endWall(walls.entry, 1, [ENTRY_DOOR, ENTRY_WINDOW], plaster, trim);
  endWall(walls.rear, -1, REAR_WINDOWS, plaster, trim);
  doorway(walls.entry);

  const windowFrame = standard(0xb0b3aa, .58, .24);
  const glazing = standard(0xc4d1cc, .38);
  addWindow(walls.entry, ENTRY_WINDOW, 1, windowFrame, glazing);
  for (const opening of REAR_WINDOWS) {
    addWindow(walls.rear, opening, -1, windowFrame, glazing);
    curtain(walls.rear, opening.x, opening.width, 2.36, .80, DEPTH / 2, -1);
  }
  curtain(walls.entry, ENTRY_WINDOW.x, ENTRY_WINDOW.width, 2.61, .79, -DEPTH / 2, 1);

  indoorColumn(walls.east, WIDTH / 2, -.03, -Math.PI / 2, .33, .052, plaster, trim);
  indoorColumn(walls.west, -WIDTH / 2, BED_WALL_COLUMN.z, Math.PI / 2,
    BED_WALL_COLUMN.width, BED_WALL_COLUMN.depth, plaster, trim);
  indoorColumn(walls.rear, .038, DEPTH / 2, Math.PI, .33, .32, plaster, trim);
  for (const x of [-.94, 1.05]) airConditioner(walls.rear, x);

  outlet(walls.entry, -1.13, .237, -DEPTH / 2, 0, true);
  outlet(walls.entry, -.93, .237, -DEPTH / 2, 0);
  outlet(walls.entry, .96, .237, -DEPTH / 2, 0);
  outlet(walls.entry, 1.21, .237, -DEPTH / 2, 0);
  for (const x of [-1.60, -1.39, 1.85, 2.06]) {
    outlet(walls.rear, x, .237, DEPTH / 2, Math.PI);
  }
  outlet(walls.east, WIDTH / 2, .24, .94, -Math.PI / 2, true);
  outlet(walls.east, WIDTH / 2, .24, 1.15, -Math.PI / 2);

  return { fixed, roof, walls };
}

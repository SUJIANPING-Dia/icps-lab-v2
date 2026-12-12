import * as THREE from './vendor/three.module.min.js';
import { acousticTile, marble, oak, plaster, surface } from './shell-finishes.js';

const WIDTH = 7, DEPTH = 10.55, HEIGHT = 2.92, WALL = .13;
const LAMP_ROWS = [-3.6, -1.8, 0, 1.8, 3.6];
const LAMP_COLUMNS = [-1.8, 0, 1.8];
const TAU = Math.PI * 2;

function palette() {
  const finish = (roughness, metalness = 0) =>
    new THREE.MeshStandardMaterial({ roughness, metalness, vertexColors: true });
  const textile = surface(32, 32, (ctx, w, h) => {
    ctx.fillStyle = '#f6f6f6';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#dedede';
    for (let i = 0; i < 32; i += 2) {
      ctx.fillRect(i, 0, 1, h);
      ctx.fillRect(0, i, w, .5);
    }
  }, true);
  textile.repeat.set(9, 9);
  return {
    matte: finish(.87),
    chrome: finish(.36, .61),
    satin: finish(.44, .08),
    fabric: new THREE.MeshStandardMaterial({
      side: THREE.DoubleSide, map: textile, roughness: 1, vertexColors: true,
    }),
    glow: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
  };
}

// Compile each cutaway as one indexed mesh per finish. All dimensions below
// are local to that section, so hiding one wall also hides its trim and fittings.
class Section {
  constructor(materials) {
    this.m = materials;
    this.parts = new Map();
  }

  add(geometry, finish, tint, x = 0, y = 0, z = 0) {
    if (!this.parts.has(finish)) {
      this.parts.set(finish, { position: [], normal: [], uv: [], color: [], index: [] });
    }
    const batch = this.parts.get(finish);
    const { position, normal, uv, color } = geometry.attributes;
    const paint = new THREE.Color(tint);
    const start = batch.position.length / 3;
    for (let i = 0; i < position.count; i++) {
      batch.position.push(position.getX(i) + x, position.getY(i) + y, position.getZ(i) + z);
      batch.normal.push(normal.getX(i), normal.getY(i), normal.getZ(i));
      batch.uv.push(uv.getX(i), uv.getY(i));
      batch.color.push(
        paint.r * (color ? color.getX(i) : 1),
        paint.g * (color ? color.getY(i) : 1),
        paint.b * (color ? color.getZ(i) : 1),
      );
    }
    const indices = geometry.index;
    for (let i = 0; i < (indices?.count ?? position.count); i++) {
      batch.index.push(start + (indices ? indices.getX(i) : i));
    }
  }

  box(finish, tint, x, y, z, w, h, d) {
    this.add(new THREE.BoxGeometry(w, h, d), finish, tint, x, y, z);
  }

  group(name, x = 0, z = 0, yaw = 0) {
    const group = new THREE.Group();
    group.name = name;
    group.position.set(x, 0, z);
    group.rotation.y = yaw;
    for (const [finish, batch] of this.parts) {
      const geometry = new THREE.BufferGeometry();
      for (const attr of ['position', 'normal', 'uv', 'color']) {
        geometry.setAttribute(attr, new THREE.Float32BufferAttribute(batch[attr], attr === 'uv' ? 2 : 3));
      }
      geometry.setIndex(batch.index);
      const mesh = new THREE.Mesh(geometry, finish);
      mesh.receiveShadow = true;
      group.add(mesh);
    }
    return group;
  }
}

function floor(materials) {
  const base = new Section(materials);
  const w = WIDTH / 2, d = DEPTH / 2;
  const marbleX = .233, marbleZ = 1.788;
  base.box(materials.matte, 0x958b7d, 0, -.077, 0, WIDTH + 2 * WALL, .132, DEPTH + 2 * WALL);
  base.box(materials.matte, 0xb19d82, 0, -.009, 0, WIDTH + .008, .004, DEPTH + .008);

  // Share world-space UVs across the two runs of oak. The edge samples
  // concentrate vertex shading at the skirting instead of using decals.
  function finish(material, left, right, front, back) {
    const axis = (a, b) => {
      const steps = Math.ceil((b - a) / .50);
      const mid = Array.from({ length: steps }, (_, i) => a + .34 + (b - a - .68) * i / (steps - 1));
      return [a, a + .025, a + .105, ...mid, b - .105, b - .025, b];
    };
    const xs = axis(left, right), zs = axis(front, back);
    const panel = new THREE.PlaneGeometry(1, 1, xs.length - 1, zs.length - 1);
    panel.rotateX(-Math.PI / 2);
    const { position, uv } = panel.attributes;
    const color = [];
    for (let j = 0; j < zs.length; j++) {
      for (let i = 0; i < xs.length; i++) {
        const x = xs[i], z = zs[j], k = j * xs.length + i;
        position.setXYZ(k, x, 0, z);
        uv.setXY(k, x - marbleX, marbleZ - z);
        const edge = Math.min(w - Math.abs(x), d - Math.abs(z));
        const ao = 1 - .43 * Math.exp(-edge / .077) - .22 * Math.exp(-edge / .92);
        color.push(ao, ao, ao);
      }
    }
    panel.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
    base.add(panel, material, 0xffffff);
  }
  const timber = oak();
  finish(timber, -w, w, -d, marbleZ);
  finish(timber, -w, marbleX, marbleZ, d);
  finish(marble(), marbleX, w, marbleZ, d);
  return base.group('floor');
}

function skirting(wall, x, w, depth = 0) {
  const { matte, satin } = wall.m;
  wall.box(matte, 0x242526, x, .044, depth + .009, w, .088, .018);
  wall.box(satin, 0x3b3b3a, x, .088, depth + .008, w, .005, .017);
  wall.box(matte, 0x121314, x, .007, depth + .018, w, .014, .004);
}

function sockets(wall, x, accent = false) {
  const { matte, satin } = wall.m;
  wall.box(matte, 0xaca99f, x, .235, .005, .126, .074, .01);
  wall.box(satin, 0xe1dfd5, x, .237, .011, .121, .068, .009);
  if (accent) {
    wall.box(satin, 0x90352d, x, .237, .016, .081, .032, .003);
    return;
  }
  for (const pos of [x - .024, x + .024]) {
    wall.box(matte, 0xc8c5b9, pos, .237, .016, .043, .036, .002);
    for (const side of [-1, 1]) wall.box(matte, 0x575850, pos + side * .008, .243, .018, .004, .012, .002);
    wall.box(matte, 0x575850, pos, .227, .018, .007, .004, .002);
  }
}

function doors(wall, { x, width, top }) {
  const { chrome, satin, matte } = wall.m;
  const w = width / 2;
  wall.box(matte, 0x383833, x, top / 2, -.087, width, top, .016);
  wall.box(chrome, 0xb6b3a8, x, .004, -.048, width, .008, .21);
  wall.box(chrome, 0x918e85, x, top - .011, -.046, width + .026, .036, .16);
  for (const sign of [-1, 1]) {
    const edge = x + sign * (w - .014);
    wall.box(chrome, 0x88877f, edge, top / 2, -.046, .035, top - .014, .16);
    wall.box(chrome, 0xbbb7a9, x + sign * (w / 2 - .015), top / 2 - .009, -.014,
      w - .043, top - .053, .054);
    wall.box(chrome, 0xd7d2c4, x + sign * .008, top / 2 - .009, .014, .006, top - .053, .005);
    for (const y of [.24, 1.03, 1.87]) {
      wall.add(new THREE.CylinderGeometry(.008, .008, .083, 8), chrome, 0xbcb7ad,
        edge - sign * .021, y, .024);
    }
  }
  const handle = x - .062;
  wall.box(chrome, 0x74716b, handle, .99, .024, .041, .195, .02);
  for (const y of [.944, 1.031]) {
    wall.add(new THREE.CylinderGeometry(.017, .017, .039, 14).rotateX(Math.PI / 2),
      chrome, 0xb4b2a6, handle, y, .049);
  }
  wall.box(satin, 0x353232, handle - .058, 1.031, .074, .13, .021, .022);
}

function windowAndDrapes(wall, {x, width, bottom, top}) {
  const { chrome, matte, fabric, satin } = wall.m;
  const h = top - bottom;
  wall.box(satin, 0xbbd2d3, x, bottom + h / 2, -.091, width, h, .015);
  for (const edge of [x - width / 2 + .015, x, x + width / 2 - .015]) {
    wall.box(chrome, 0xb3b5af, edge, bottom + h / 2, -.078, .032, h, .07);
  }
  for (const y of [bottom, top]) wall.box(chrome, 0xacaea9, x, y, -.078, width, .049, .076);
  wall.box(matte, 0xeeeae3, x, bottom - .008, -.046, width + .044, .021, .163);

  const header = top + (width > 2 ? .11 : .09);
  const length = header - (width > 2 ? .79 : .80);
  wall.box(chrome, 0x8a8479, x, header + .005, .076, width + .07, .019, .027);
  for (const sign of [-1, 1]) {
    wall.box(chrome, 0x8a8479, x + sign * (width / 2 - .014), header + .004, .04, .02, .022, .08);
  }

  // Separate drawn leaves: pleats are pinched at the tape and relax towards
  // the hem. Include extra rows on each seam to keep the silhouette soft.
  const folds = Math.round(width / .255), cols = 9 * folds;
  const rows = [0, .017, .034, .044, .052, .062, .085, .12, .19, .31, .47, .64, .78, .90, .928, .932, .94, .99, 1];
  for (const sign of [-1, 1]) {
    const leaf = new THREE.PlaneGeometry(1, 1, cols, rows.length - 1);
    const { position, uv } = leaf.attributes;
    const color = [];
    for (const [j, v] of rows.entries()) {
      for (let i = 0; i <= cols; i++) {
        const u = i / cols;
        const phase = u * folds * TAU + .56 * Math.sin(u * 13 + sign * v * 2) + .29 * Math.cos(u * 22 - v) + sign * .18;
        const curtain = Math.cos(phase);
        const gather = Math.exp(-((v - .056) ** 2) / .0017);
        const breadth = width / 2 + .019;
        const billow = .014 * Math.sin(8 * u + 3 * v + sign) + .004 * Math.cos(29 * u - 6 * v);
        const sx = x + sign * breadth / 2 + (u - .5) * breadth
          + .006 * Math.sin(phase) * (1.35 - v) + .009 * Math.sin(v * 4) - sign * .008;
        const sy = header - v * length + (.004 * Math.sin(phase) + billow * .45) * v ** 4;
        const sz = .102 + sign * .006 + .036 * curtain * (1 - .64 * gather) + billow
          + .009 * gather * Math.cos(phase * 2) + .006 * Math.sin(phase * 2 + .36);
        const seam = (v === .932 || v === .052) ? .82 : 1;
        const ao = (.81 + .18 * curtain) * (1 - .23 * Math.exp(-v * 21)) * seam;
        color.push(ao, ao, ao);
        const index = j * (cols + 1) + i;
        position.setXYZ(index, sx, sy, sz);
        uv.setXY(index, u * breadth, v * length);
      }
    }
    leaf.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
    leaf.computeVertexNormals();
    wall.add(leaf, fabric, 0x9d9786);
  }
}

function airConditioner(wall, x) {
  const { satin, matte, glow } = wall.m;
  // Side profile of the indoor split unit, swept across the wall.
  const profile = new THREE.Shape();
  profile.moveTo(-.016, -.116);
  profile.lineTo(-.016, .134);
  profile.lineTo(-.125, .134);
  profile.quadraticCurveTo(-.208, .134, -.211, .066);
  profile.lineTo(-.216, -.036);
  profile.quadraticCurveTo(-.211, -.115, -.126, -.133);
  profile.lineTo(-.035, -.133);
  profile.closePath();
  const body = new THREE.ExtrudeGeometry(profile, {
    depth: 1.075, curveSegments: 12, bevelSegments: 2, bevelSize: .009, bevelThickness: .009,
  }).rotateY(Math.PI / 2);
  wall.add(body, satin, 0xe4e9ef, x - .5375, 2.51, 0);
  wall.box(matte, 0x868680, x, 2.605, .215, 1.033, .009, .009);
  wall.box(matte, 0x282b29, x, 2.438, .203, 1.004, .046, .027);
  for (let v = -8; v <= 8; ++v) {
    wall.box(matte, 0x525454, x + v * .055, 2.439, .217, .003, .043, .004);
  }
  wall.add(new THREE.BoxGeometry(1.014, .01, .066).rotateX(.36), satin, 0xe0dfd7, x, 2.415, .207);
  wall.box(satin, 0x96958f, x - .437, 2.509, .227, .076, .014, .003);
  wall.box(glow, 0x8fe6b6, x + .427, 2.495, .227, .012, .006, .003);
}

// Wall-local coordinates use +z towards the room, x running left to right
// as seen by a visitor facing the wall. The rear and west walls reverse x.
function buildWall(materials, name, span, {
  openings = [], column, ac = [], outlets = [], isSide = false,
}) {
  const wall = new Section(materials);
  const { matte, satin, fabric } = wall.m;
  const paint = plaster(span, HEIGHT, openings, column, ac, isSide ? LAMP_ROWS : LAMP_COLUMNS);
  const edge = span / 2 + (isSide ? WALL : 0);
  // Cut openings out of one extrusion. Shared cross sections between boxes
  // leave hairline cracks above doorways under multisample antialiasing.
  const outline = new THREE.Shape();
  let start = -edge;
  outline.moveTo(-edge, 0);
  for (const opening of openings) {
    const { x, width, bottom, top } = opening;
    const a = x - width / 2, b = x + width / 2;
    if (bottom > 0) {
      // A 1 mm rebate, hidden by the frame, keeps the two sill cuts from
      // being collinear. Otherwise triangulation can leave a crack between them.
      const reveal = new THREE.Path();
      const inset = x < 0 ? .001 : 0;
      reveal.moveTo(a, bottom + inset);
      reveal.lineTo(a, top - inset);
      reveal.lineTo(b, top - inset);
      reveal.lineTo(b, bottom + inset);
      reveal.closePath();
      outline.holes.push(reveal);
      windowAndDrapes(wall, opening);
    } else {
      outline.lineTo(a, 0);
      outline.lineTo(a, top);
      outline.lineTo(b, top);
      outline.lineTo(b, 0);
      skirting(wall, (start + a) / 2, a - start);
      start = b;
      doors(wall, opening);
    }
  }
  outline.lineTo(edge, 0);
  outline.lineTo(edge, HEIGHT);
  outline.lineTo(-edge, HEIGHT);
  outline.closePath();
  const panel = new THREE.ExtrudeGeometry(outline, { depth: WALL, bevelEnabled: false });
  const { position, uv } = panel.attributes;
  for (let i = 0; i < position.count; i++) {
    uv.setXY(i, position.getX(i) / span + .5, position.getY(i) / HEIGHT);
  }
  wall.add(panel, paint, 0xffffff, 0, 0, -WALL);
  const lower = Math.max(-span / 2, start);
  skirting(wall, (lower + span / 2) / 2, span / 2 - lower);
  if (column) {
    const {x, w, depth} = column;
    const pillar = new THREE.BoxGeometry(w, HEIGHT, depth, 1, 6, 1);
    const tones = [];
    const coords = pillar.attributes.position;
    for (let i = 0; i < coords.count; i++) {
      const t = coords.getY(i) / HEIGHT;
      const ao = 1 - .28 * (2 * t) ** 4 - .13 * (.5 - coords.getZ(i) / depth);
      tones.push(ao, ao, ao);
    }
    pillar.setAttribute('color', new THREE.Float32BufferAttribute(tones, 3));
    wall.add(pillar, matte, 0xe6e9eb, x, HEIGHT / 2, depth / 2);
    skirting(wall, x, w + .029, depth);
    for (const sign of [-1, 1]) {
      wall.box(matte, 0x242526, x + sign * (w / 2 + .007), .045, depth / 2, .014, .09, depth);
    }
  }
  if (name === 'west') {
    const start = column.x - column.w / 2;
    const run = start + span / 2, x = start - run / 2;
    wall.box(fabric, 0xa8a49d, x, .592, .014, run, 1.008, .028);
    wall.box(matte, 0x746d65, x, 1.089, .019, run, .015, .039);
    wall.box(satin, 0x918b82, x, 1.112, .021, run, .035, .042);
  }
  for (const x of ac) airConditioner(wall, x);
  for (const [x, accent] of outlets) sockets(wall, x, accent);
  return wall;
}

function troffer(roof, x, z) {
  const { chrome, glow, matte } = roof.m;
  // The diffuser sits above the baffles. The parallax remains visible when
  // looking down the length of the room.
  roof.box(glow, 0xdfeef5, x, HEIGHT + .046, z, .574, .006, .574);
  for (const sign of [-1, 1]) {
    roof.box(matte, 0xb3b6b4, x + sign * .282, HEIGHT + .022, z, .014, .052, .575);
    roof.box(matte, 0xb3b6b4, x, HEIGHT + .022, z + sign * .282, .555, .052, .014);
  }
  for (let i = -1; i <= 1; i++) {
    roof.box(glow, 0xffffff, x, HEIGHT + .019, z + i * .178, .55, .019, .124);
  }
  for (let i = -2; i <= 2; i++) {
    roof.box(chrome, 0xd7dedd, x + i * .093, HEIGHT + .009, z, .006, .027, .552);
  }
  for (const sign of [-1, 1]) {
    roof.box(chrome, 0xdde5e5, x, HEIGHT + .008, z + sign * .09, .554, .027, .011);
  }
}

function brassFan(roof, z, yaw) {
  const x = -.23;
  const { chrome, satin, matte } = roof.m;
  const brass = 0xc4a675;
  const turn = path => roof.add(new THREE.LatheGeometry(
    path.map(([r, drop]) => new THREE.Vector2(r, -drop)), 24,
  ), chrome, brass, x, HEIGHT, z);
  // Turned canopy and motor cap, profiles listed from bottom to top.
  turn([[0, .052], [.049, .052], [.062, .043], [.064, .029], [.084, .019],
    [.086, .01], [.082, .001]]);
  turn([[0, .456], [.039, .447], [.044, .438], [.042, .408], [.058, .397], [.058, .386],
    [.093, .38], [.126, .361], [.133, .35], [.13, .34], [.128, .303], [.139, .298],
    [.138, .284], [.126, .266], [.096, .251], [.037, .247], [.029, .23], [0, .23]]);
  roof.add(new THREE.CylinderGeometry(.012, .012, .21, 12), chrome, 0x765d3b, x, HEIGHT - .143, z);
  roof.add(new THREE.CylinderGeometry(.131, .131, .017, 24), matte, 0x554732, x, HEIGHT - .327, z);
  const paddle = new THREE.Shape();
  paddle.moveTo(.181, -.042);
  paddle.quadraticCurveTo(.267, -.067, .594, -.072);
  paddle.bezierCurveTo(.723, -.072, .728, .078, .594, .078);
  paddle.lineTo(.268, .062);
  paddle.lineTo(.181, .041);
  paddle.closePath();
  const wood = new THREE.ExtrudeGeometry(paddle, { depth: .01, bevelEnabled: false, curveSegments: 7 });
  wood.rotateX(-Math.PI / 2).rotateX(.19);
  const mount = new THREE.BoxGeometry(.14, .014, .044).translate(.169, .002, 0).rotateX(.19);
  for (let i = 0; i < 5; i++) {
    const angle = yaw + i * TAU / 5;
    roof.add(wood.clone().rotateY(angle), satin, 0x826148, x, HEIGHT - .338, z);
    roof.add(mount.clone().rotateY(angle), chrome, brass, x, HEIGHT - .338, z);
  }
  roof.add(new THREE.CylinderGeometry(.0018, .0018, .469, 6), chrome, 0x8c7040, x, 2.23, z);
  roof.add(new THREE.SphereGeometry(.011, 8, 6).scale(1, 1.7, 1), chrome, brass, x, 1.99, z);
}

function ceiling(materials) {
  const roof = new Section(materials);
  const tile = acousticTile();
  const { matte } = materials;
  roof.box(matte, 0xe0e0d8, 0, HEIGHT + .091, 0, WIDTH + 2 * WALL, .071, DEPTH + 2 * WALL);
  const clip = (value, span) => Math.max(-span / 2, Math.min(span / 2, value));
  for (let i = -6; i <= 6; i++) {
    const left = clip(i * .6 - .3, WIDTH), right = clip(i * .6 + .3, WIDTH);
    for (let j = -9; j <= 9; j++) {
      const front = clip(j * .6 - .3, DEPTH), back = clip(j * .6 + .3, DEPTH);
      const x = (left + right) / 2, z = (front + back) / 2;
      if ((Math.abs(i) === 3 && j % 3 === 0 && Math.abs(j) <= 6) || (i === 0 && Math.abs(j) === 3)) {
        troffer(roof, x, z);
      } else {
        const panel = new THREE.PlaneGeometry(right - left, back - front).rotateX(Math.PI / 2);
        const edge = Math.abs(i) === 6 || Math.abs(j) === 9;
        roof.add(panel, tile, edge ? 0xe6e6e5 : 0xffffff, x, HEIGHT, z);
      }
    }
    if (i < 6) roof.box(matte, 0x9ba2a8, right, HEIGHT - .005, 0, .023, .011, DEPTH);
  }
  for (let i = -9; i < 9; i++) {
    roof.box(matte, 0xa5abb0, 0, HEIGHT - .004, i * .6 + .3, WIDTH, .01, .023);
  }
  for (const sign of [-1, 1]) {
    roof.box(matte, 0x929692, sign * (WIDTH / 2 - .016), HEIGHT - .011, 0, .032, .015, DEPTH);
    roof.box(matte, 0x7c7d77, 0, HEIGHT - .011, sign * (DEPTH / 2 - .016), WIDTH, .015, .032);
  }
  brassFan(roof, -3.17, .28);
  brassFan(roof, 0, .70);
  brassFan(roof, 3.17, .51);
  return roof.group('ceiling');
}

export function buildArchitecture() {
  const m = palette();
  const entry = buildWall(m, 'entry', WIDTH, {
    openings: [
      { x: -2.155, width: 1.70, bottom: 0, top: 2.12 },
      { x: 1.06, width: 2.38, bottom: .91, top: 2.50 },
    ],
    outlets: [[-1.13, true], [-.93], [.96], [1.21]],
  });
  const rear = buildWall(m, 'rear', WIDTH, {
    openings: [
      { x: -2.54, width: 1.36, bottom: .93, top: 2.27 },
      { x: 2.47, width: 1.36, bottom: .93, top: 2.27 },
    ],
    column: { x: -.038, w: .33, depth: .32 },
    ac: [-1.05, .94],
    outlets: [[1.60], [1.39], [-1.85], [-2.06]],
  });
  const east = buildWall(m, 'east', DEPTH, {
    isSide: true, column: { x: -.03, w: .33, depth: .052 },
    outlets: [[.94, true], [1.15]],
  });
  const west = buildWall(m, 'west', DEPTH, {
    isSide: true, column: { x: -.90, w: .34, depth: .235 },
  });
  return {
    fixed: floor(m),
    roof: ceiling(m),
    walls: {
      east: east.group('east', WIDTH / 2, 0, -Math.PI / 2),
      west: west.group('west', -WIDTH / 2, 0, Math.PI / 2),
      entry: entry.group('entry', 0, -DEPTH / 2, 0),
      rear: rear.group('rear', 0, DEPTH / 2, Math.PI),
    },
  };
}

import * as THREE from './vendor/three.module.min.js';

// Measurements in metres. Textures are generated once, with no external images.
export function surface(width, height, draw, repeat = false) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext('2d'), width, height);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  if (repeat) map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 4;
  return map;
}

function grainField(seed) {
  const field = new Float32Array(256 * 256);
  for (let i = 0; i < field.length; i++) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    field[i] = seed / 4294967296 - .5;
  }
  return (x, y) => {
    const ix = Math.floor(x), iy = Math.floor(y);
    const u = x - ix, v = y - iy;
    const a = (iy & 255) << 8, b = ((iy + 1) & 255) << 8;
    const l = ix & 255, r = (ix + 1) & 255;
    return (field[a + l] * (1 - u) + field[a + r] * u) * (1 - v)
      + (field[b + l] * (1 - u) + field[b + r] * u) * v;
  };
}

export function oak() {
  const map = surface(1024, 1024, (ctx, w, h) => {
    const noise = grainField(3041);
    const pixels = ctx.createImageData(w, h);
    const data = pixels.data;
    // Each strip has its own cut, grain direction and end joints. Keep the
    // narrowest fibres at the camera's mipmapped resolution to avoid shimmer.
    const boards = 32, plank = w / 4;
    for (let y = 0; y < h; ++y) {
      const row = Math.floor(y * boards / h);
      const offset = Math.round(plank * noise(row, 36));
      const across = y % (h / boards);
      for (let x = 0; x < w; ++x) {
        const board = (x + offset + w) % w;
        const length = board % plank;
        const cut = row * 4 + Math.floor(board / plank);
        const t = length / plank + noise(cut, 0);
        const v = across + 4 * noise(t * 3, cut) + .8 * noise(t * 14, cut);
        const ring = 16 * noise(t * 2, v * .19 + cut * 9);
        const grain = 21 * noise(t * 9, v * .79 + cut * 13)
          + 14 * noise(t * 31, v * 1.1 + cut * 17) + 9 * noise(x, y);
        const pore = Math.max(0, noise(t * 48, v + cut) - .25) * 47;
        const seam = length === 0 ? -17 : across === 0 ? -10 : across === 1 ? 4 : 0;
        const tone = 12 * noise(cut, 124) + ring + grain - pore + seam;
        const i = 4 * (y * w + x);
        data[i] = 168 + tone;
        data[i + 1] = 140 + tone + 5 * noise(cut, 133);
        data[i + 2] = 107 + tone * .94 + 9 * noise(cut, 166);
        data[i + 3] = 255;
      }
    }
    ctx.putImageData(pixels, 0, 0);
  }, true);
  // Four 1.2 m planks across, thirty-two 15 cm courses deep.
  map.repeat.set(1 / 4.8, 1 / 4.8);
  return new THREE.MeshStandardMaterial({
    map, bumpMap: map, bumpScale: .00046, roughness: .34, vertexColors: true,
  });
}

export function marble() {
  const map = surface(576, 576, (ctx, w, h) => {
    const noise = grainField(417);
    const pixels = ctx.createImageData(w, h);
    const data = pixels.data;
    for (let y = 0; y < h; ++y) {
      for (let x = 0; x < w; ++x) {
        const block = Math.floor(x / 96) + 6 * Math.floor(y / 96);
        const u = (x + y * .34) / 41 + block, v = y / 64;
        const warp = .42 * noise(u * 2, v * 3) + .18 * noise(u * 8, v * 9)
          + .06 * noise(u * 25, v * 33);
        const vein = Math.abs(noise(u + warp, v + warp));
        const line = Math.max(0, 1 - 23 * vein);
        const seam = x % 96 === 0 || y % 96 === 0;
        const value = 206 + 15 * noise(u * 1.7, v * 1.9) + 18 * warp + 8 * noise(x, y)
          - 24 * line * line - (seam ? 22 : 0);
        const i = 4 * (y * w + x);
        data[i] = value - 5;
        data[i + 1] = value;
        data[i + 2] = value + 3;
        data[i + 3] = 255;
      }
    }
    ctx.putImageData(pixels, 0, 0);
  }, true);
  map.repeat.set(1 / 3.6, 1 / 3.6);
  return new THREE.MeshStandardMaterial({
    map, bumpMap: map, bumpScale: .0008, roughness: .38, vertexColors: true,
  });
}

// Bake only immovable details into each wall. The viewer can still move any
// furnishing without leaving a shadow on the wall.
export function plaster(span, height, openings, column, ac, lamps) {
  const map = surface(Math.ceil(span * 90), 264, (ctx, w, h) => {
    const wash = ctx.createLinearGradient(0, 0, 0, h);
    for (const [y, color] of [
      [0, '#a8aba9'], [.012, '#bdc0c0'], [.13, '#dee4e7'], [.42, '#e9eef1'],
      [.75, '#e5eaec'], [.94, '#e4e1e0'], [.97, '#cdc6b9'], [1, '#8b867c'],
    ]) wash.addColorStop(y, color);
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, w, h);
    const scale = w / span;
    const px = x => w / 2 + x * scale;
    const py = y => h * (1 - y / height);
    for (const x of lamps) {
      const pool = ctx.createRadialGradient(px(x), .26 * h, 0, px(x), .26 * h, 1.47 * scale);
      pool.addColorStop(0, 'rgba(255,255,255,.43)');
      pool.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = pool;
      ctx.fillRect(0, 0, w, h);
    }
    function crease(x, direction) {
      const shade = ctx.createLinearGradient(px(x), 0, px(x + direction * .41), 0);
      for (const [stop, alpha] of [[0, .21], [.08, .115], [.28, .055], [1, 0]]) {
        shade.addColorStop(stop, 'rgba(46,45,37,' + alpha + ')');
      }
      ctx.fillStyle = shade;
      ctx.fillRect(px(x), 0, direction * .41 * scale, h);
    }
    for (const sign of [-1, 1]) {
      crease(-sign * span / 2, sign);
      if (column) crease(column.x + sign * column.w / 2, sign);
    }
    function contact(x, width, bottom, top, radius) {
      ctx.save();
      ctx.shadowBlur = radius * scale;
      ctx.shadowOffsetY = radius * scale * .55;
      ctx.shadowColor = 'rgba(31,28,21,.53)';
      ctx.fillStyle = '#aaa69d';
      ctx.fillRect(px(x - width / 2), py(top), width * scale, (top - bottom) * h / height);
      ctx.restore();
    }
    for (const {x, width, bottom, top} of openings) contact(x, width - .035, bottom, top - .02, bottom ? .15 : .04);
    for (const x of ac) contact(x, 1.055, 2.395, 2.605, .115);
  });
  return new THREE.MeshStandardMaterial({ map, roughness: .97, vertexColors: true });
}

export function acousticTile() {
  const map = surface(128, 128, (ctx, w, h) => {
    const noise = grainField(132);
    ctx.fillStyle = '#b0c2ce';
    ctx.fillRect(0, 0, w, h);
    for (let x = 4; x < w; x += 3) {
      for (let y = 4; y < h; y += 3) {
        const s = noise(x, y);
        ctx.fillStyle = 'rgba(42,39,33,' + (.25 + .32 * s) + ')';
        ctx.fillRect(x, y, .85, 1.35 + s);
      }
    }
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#bbbcb7';
    ctx.strokeRect(1, 1, w - 2, h - 2);
  });
  return new THREE.MeshStandardMaterial({
    map, vertexColors: true, roughness: .96, emissive: 0xcad8e8, emissiveIntensity: .11,
  });
}

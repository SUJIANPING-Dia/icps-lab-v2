const contactTolerance = 0.004;
const coordinateLimit = 100;
const radiansPerDegree = Math.PI / 180;
const configVersion = 1;

function getWorldFootprint(entry) {
  entry.object.updateWorldMatrix(true, false);
  const matrix = entry.object.matrixWorld.elements;
  const transform = ({ x, z }) => ({
    x: matrix[0] * x + matrix[8] * z + matrix[12],
    z: matrix[2] * x + matrix[10] * z + matrix[14],
  });
  const outline = entry.outline.map(transform);
  return {
    outline,
    parts: entry.parts ? entry.parts.map((part) => part.map(transform)) : [outline],
  };
}

function projections(points, x, z) {
  let min = Infinity;
  let max = -Infinity;
  for (const point of points) {
    const depth = point.x * x + point.z * z;
    min = Math.min(min, depth);
    max = Math.max(max, depth);
  }
  return { min, max };
}

function hasSeparatingEdge(edges, a, b) {
  for (let i = 0; i < edges.length; i++) {
    const start = edges[i];
    const end = edges[(i + 1) % edges.length];
    const dx = end.x - start.x;
    const dz = end.z - start.z;
    const length = Math.hypot(dx, dz);
    if (length < 1e-9) continue;
    const rangeA = projections(a, dz / length, -dx / length);
    const rangeB = projections(b, dz / length, -dx / length);
    if (rangeA.max <= rangeB.min + contactTolerance || rangeB.max <= rangeA.min + contactTolerance) {
      return true;
    }
  }
  return false;
}

function overlaps(partsA, partsB) {
  return partsA.some((a) => partsB.some((b) => !hasSeparatingEdge(a, a, b) && !hasSeparatingEdge(b, a, b)));
}

function isOutside(points, { halfWidth, halfDepth }) {
  return points.some(({ x, z }) => Math.abs(x) > halfWidth + contactTolerance
    || Math.abs(z) > halfDepth + contactTolerance);
}

function includesPoint(outline, x, z) {
  let inside = false;
  for (let i = 0; i < outline.length; i++) {
    const a = outline[i];
    const b = outline[(i + 1) % outline.length];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const lengthSquared = dx * dx + dz * dz;
    if (lengthSquared < 1e-18) continue;
    const along = ((x - a.x) * dx + (z - a.z) * dz) / lengthSquared;
    const side = (x - a.x) * dz - (z - a.z) * dx;
    if (along >= 0 && along <= 1 && Math.abs(side) < 1e-8 * Math.sqrt(lengthSquared)) return true;
    if ((a.z > z) !== (b.z > z) && x < a.x + (z - a.z) * dx / dz) inside = !inside;
  }
  return inside;
}

function normalAngle(degrees) {
  const remainder = degrees % 360;
  const positive = remainder < 0 ? remainder + 360 : remainder;
  return positive === 360 || positive === 0 ? 0 : positive;
}

function validCoordinate(value) {
  return Number.isFinite(value) && Math.abs(value) <= coordinateLimit;
}

function hasExactlyKeys(value, keys) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    && Object.keys(value).length === keys.length && keys.every((key) => Object.hasOwn(value, key));
}

export function createPlacement(furniture, room, copy) {
  const entries = [];
  const obstacles = [];
  furniture.traverse((object) => {
    const data = object.userData.placement;
    if (!data) return;
    const { id, outline, parts } = data;
    const label = copy.furnitureNames[data.label] ?? data.label;
    if (!id) {
      obstacles.push({ label, outline, parts, object });
      return;
    }
    entries.push({
      id, label, outline, parts, object, angle: 0,
      original: { x: object.position.x, z: object.position.z, yaw: object.rotation.y },
    });
  });
  const items = entries.map(({ id, label, object }) => ({ id, label, object }));
  const byId = new Map(entries.map((entry) => [entry.id, entry]));
  const ids = items.map(({ id }) => id);
  const occupied = [...entries, ...obstacles];

  function findItem(id) {
    const entry = byId.get(id);
    if (!entry) throw new Error('找不到這件家具。');
    return entry;
  }

  function applyAngle(entry, degrees) {
    entry.angle = normalAngle(degrees);
    entry.object.rotation.y = entry.original.yaw + entry.angle * radiansPerDegree;
  }

  function applyPosition(entry, x, z) {
    entry.object.position.x = x;
    entry.object.position.z = z;
  }

  function move(id, x, z) {
    const entry = findItem(id);
    if (!validCoordinate(x) || !validCoordinate(z)) throw new Error('家具位置無效。');
    applyPosition(entry, x, z);
  }

  function getAngle(id) {
    return findItem(id).angle;
  }

  function setAngle(id, degrees) {
    const entry = findItem(id);
    if (!Number.isFinite(degrees)) throw new Error('家具角度無效。');
    applyAngle(entry, degrees);
  }

  function restoreOriginal() {
    for (const entry of entries) {
      applyPosition(entry, entry.original.x, entry.original.z);
      applyAngle(entry, 0);
    }
  }

  function serialize() {
    const poses = entries.map(({ id, object, angle }) => [id, { x: object.position.x, z: object.position.z, angle }]);
    return JSON.stringify({ version: configVersion, items: Object.fromEntries(poses) }, null, 2);
  }

  function load(text) {
    if (typeof text !== 'string') throw new Error('配置檔格式無效。');
    let config;
    try {
      config = JSON.parse(text);
    } catch {
      throw new Error('配置檔不是有效的 JSON。');
    }
    if (!hasExactlyKeys(config, ['version', 'items']) || config.version !== configVersion
      || !hasExactlyKeys(config.items, ids)) {
      throw new Error('配置檔版本有誤，或家具清單不完整。');
    }
    const pending = entries.map((entry) => {
      const pose = config.items[entry.id];
      if (!hasExactlyKeys(pose, ['x', 'z', 'angle']) || !validCoordinate(pose.x)
        || !validCoordinate(pose.z) || !Number.isFinite(pose.angle)) {
        throw new Error('「' + entry.label + '」的位置或角度無效。');
      }
      return { entry, pose };
    });
    for (const { entry, pose } of pending) {
      applyPosition(entry, pose.x, pose.z);
      applyAngle(entry, pose.angle);
    }
  }

  function report() {
    const footprints = occupied.map((entry) => ({ entry, ...getWorldFootprint(entry) }));
    const warnings = new Map();
    for (const item of footprints) {
      if (!item.entry.id) continue;
      const reasons = new Set();
      if (isOutside(item.outline, room)) reasons.add(copy.outside);
      for (const other of footprints) {
        if (item !== other && overlaps(item.parts, other.parts)) {
          reasons.add(copy.overlaps(other.entry.label));
        }
      }
      if (reasons.size) warnings.set(item.entry.id, [...reasons]);
    }
    return warnings;
  }

  function outline(id) {
    const entry = byId.get(id);
    if (!entry) return [];
    const points = getWorldFootprint(entry).outline;
    return [...points, { ...points[0] }];
  }

  function hitTest(x, z, preferredId) {
    const hits = (entry) => includesPoint(getWorldFootprint(entry).outline, x, z);
    const preferred = byId.get(preferredId);
    if (preferred && hits(preferred)) return preferred.id;
    return entries.find(hits)?.id ?? null;
  }

  function isClear(x, z, margin = 0) {
    if (!Number.isFinite(x) || !Number.isFinite(z) || !Number.isFinite(margin) || margin < 0) return false;
    const area = [
      { x: x - margin, z: z - margin }, { x: x + margin, z: z - margin },
      { x: x + margin, z: z + margin }, { x: x - margin, z: z + margin },
    ];
    return !isOutside(area, room) && !occupied.some((entry) => overlaps([area], getWorldFootprint(entry).parts));
  }

  return { items, move, getAngle, setAngle, restoreOriginal, serialize, load, report, outline, hitTest, isClear };
}

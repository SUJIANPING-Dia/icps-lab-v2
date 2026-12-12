import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../public/space-3d/vendor/three.module.min.js';
import { buildFurniture } from '../public/space-3d/furniture.js';
import { createPlacement } from '../public/space-3d/placement.js';
import { createExhibitDisplays } from '../public/space-3d/exhibit-displays.js';
import { spaceExhibits } from '../src/data/spaceExhibits.ts';

const room = { halfWidth: 3.5, halfDepth: 5.275, height: 2.92 };
const original = {
  counter: { x: 3.493, z: -1.291, angle: 0 },
  tv: { x: .55, z: -4.62, angle: 0 },
  farBed: { x: -2.376, z: 4.239, angle: 0 },
  nearBed: { x: -2.376, z: 1.892, angle: 0 },
  woodCabinet: { x: -2.37, z: .33, angle: 0 },
};

test('rebuilt furniture preserves the five published poses and original visitor aisle', () => {
  const placement = createPlacement(buildFurniture(), room, { furnitureNames: {} });
  assert.deepEqual(JSON.parse(placement.serialize()), { version: 1, items: original });
  assert.equal(placement.report().size, 0);
  assert.ok(placement.isClear(.18, -4.03, .21));
  assert.ok(placement.isClear(-.21, 1.02, .21));
  assert.equal(placement.isClear(-2.37, .33, .21), false);
  const draft = JSON.parse(placement.serialize());
  draft.items.nearBed.angle = 180;
  placement.load(JSON.stringify(draft));
  assert.equal(placement.getAngle('nearBed'), 180);
  placement.restoreOriginal();
  assert.deepEqual(JSON.parse(placement.serialize()).items, original);
});

test('the eight physical mounts retain their original locations after attachment to real furniture', () => {
  const scene = new THREE.Scene();
  const furniture = buildFurniture();
  scene.add(furniture);
  const placement = createPlacement(furniture, room, { furnitureNames: {} });
  const supports = new Map(placement.items.map(item => [item.id, item]));
  const markers = spaceExhibits.map(work => ({ dataset: {
    exhibitOpen: String(work.id), exhibitCode: work.code,
    exhibitX: work.position[0], exhibitZ: work.position[2], exhibitAnchor: work.anchor,
    planX: work.planXZ?.[0] ?? work.position[0], planZ: work.planXZ?.[1] ?? work.position[2],
    planAnchor: work.planAnchor,
  } }));
  const displays = createExhibitDisplays(scene, { querySelectorAll: () => markers }, supports);
  const positions = [[-2.50,.33], [-1.78,.33], [-2.25,1.88], [-2.25,4.24],
    [1.82,3.53], [1.26,0], [1.26,-1.20], [2.99,-3.43]];
  for (const [index, [x, z]] of positions.entries()) {
    const pin = displays.markerAnchor(String(index + 1), false);
    const mount = pin.parent;
    const point = mount.getWorldPosition(new THREE.Vector3());
    assert.ok(point.distanceTo(new THREE.Vector3(x, 0, z)) < 1e-6);
    const rotation = mount.getWorldQuaternion(new THREE.Quaternion());
    assert.ok(rotation.angleTo(new THREE.Quaternion()) < 1e-6);
  }
});

test('floor movement ignores the transparent shadow receiver and stops at visible equipment', () => {
  const scene = new THREE.Scene();
  const displays = createExhibitDisplays(scene, { querySelectorAll: () => [] }, new Map());
  const camera = new THREE.PerspectiveCamera(50, 1, .01, 25);
  camera.position.y = 1.5;
  camera.lookAt(0, 0, 0);
  const canvas = { getBoundingClientRect: () => ({ left: 16, top: 32, width: 400, height: 400 }) };
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(4, 4));
  floor.rotation.x = -Math.PI / 2;
  const receiver = floor.clone();
  receiver.position.y = .001;
  receiver.userData.shadowOnly = true;
  const device = new THREE.Mesh(new THREE.BoxGeometry(.5, .6, .5));
  device.position.y = .3;
  device.userData.exhibitId = '6';
  scene.add(floor, receiver, device);
  scene.updateMatrixWorld();
  camera.updateMatrixWorld();
  const pick = () => displays.hit(216, 232, camera, canvas);
  assert.equal(pick().object.userData.exhibitId, '6');
  device.visible = false;
  assert.equal(pick().object, floor);
});

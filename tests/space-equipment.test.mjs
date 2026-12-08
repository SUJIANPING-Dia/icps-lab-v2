import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../public/space-3d/vendor/three.module.min.js';
import { spaceExhibits } from '../src/data/spaceExhibits.ts';
import { createEquipmentFactory } from '../public/space-3d/equipment.js';
import { createExhibitDisplays } from '../public/space-3d/exhibit-displays.js';

test('the catalogue has substantial, bounded 3D geometry for each installed project', () => {
  const make = createEquipmentFactory();
  for (const item of spaceExhibits) {
    const { mount } = make(item.code);
    mount.position.set(item.position[0], 0, item.position[2]);
    const b = new THREE.Box3().setFromObject(mount);
    const size = b.getSize(new THREE.Vector3());
    assert.ok(size.x > .2 && size.y > .15 && size.z > .2, item.code);
    assert.ok(b.min.x >= -3.51 && b.max.x <= 3.51 && b.min.z >= -5.28 && b.max.z <= 5.28, item.code);
    assert.ok(b.min.y >= -.015 && b.max.y < 2.92, item.code);
    let triangles = 0, calls = 0;
    mount.traverse((part) => {
      if (!part.isMesh) return;
      calls++;
      triangles += (part.geometry.index?.count ?? part.geometry.attributes.position.count) / 3;
    });
    assert.ok(triangles > 150 && calls < 80, item.code);
  }
});

test('route pins match the supplied plan while installed equipment follows its actual support', () => {
  const scene = new THREE.Scene();
  const anchors = new Map(['woodCabinet', 'nearBed', 'counter', 'farBed'].map(name => {
    const object = new THREE.Group();
    object.add(new THREE.Mesh(new THREE.BoxGeometry(.3, .3, .3), new THREE.MeshBasicMaterial()));
    scene.add(object);
    return [name, { object }];
  }));
  const buttons = spaceExhibits.map(work => ({ dataset: {
    exhibitOpen: String(work.id), exhibitCode: work.code, exhibitX: work.position[0], exhibitZ: work.position[2],
    exhibitAnchor: work.anchor, planAnchor: work.planAnchor,
    planX: work.planXZ?.[0] ?? work.position[0], planZ: work.planXZ?.[1] ?? work.position[2],
  } }));
  const display = createExhibitDisplays(scene, { querySelectorAll: () => buttons }, anchors);
  const pos = (id, top) => display.markerAnchor(id, top).getWorldPosition(new THREE.Vector3());
  const originalBedCamera = pos('4', false), originalBedStop = pos('4', true);
  const originalEar = pos('1', false);
  for (const { dataset: d } of buttons) {
    assert.deepEqual(pos(d.exhibitOpen, true).toArray(), [d.planX, 0, d.planZ]);
    const view = display.inspection(d.exhibitOpen);
    assert.ok(!view.bounds.isEmpty() && view.group.children.length > 0);
    assert.equal(view.code, d.exhibitCode);
  }
  anchors.get('woodCabinet').object.position.z += 1.25;
  anchors.get('farBed').object.position.x -= .6;
  assert.ok(Math.abs(pos('1', false).z - originalEar.z - 1.25) < 1e-6);
  assert.ok(Math.abs(pos('4', true).x - originalBedStop.x + .6) < 1e-6);
  assert.deepEqual(pos('4', false).toArray(), originalBedCamera.toArray());
});

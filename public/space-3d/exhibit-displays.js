import * as THREE from './vendor/three.module.min.js';
import { createEquipmentFactory } from './equipment.js';

// Build the installed equipment before reading the saved furniture poses. An exhibit
// on a movable cabinet, counter or bed then inherits that piece's translation and yaw.
export function createExhibitDisplays(scene, stage, furniture) {
  const displays = new Map();
  const makeEquipment = createEquipmentFactory();
  const raycaster = new THREE.Raycaster();
  const point = new THREE.Vector2();

  for (const button of stage.querySelectorAll('[data-exhibit-x]')) {
    const { exhibitOpen: id, exhibitCode: code, exhibitX, exhibitZ, exhibitAnchor } = button.dataset;
    const display = makeEquipment(code);
    if (!display) continue;
    const { mount } = display;
    mount.userData.station = id;
    mount.traverse((child) => { if (child.isMesh) child.userData.exhibitId = id; });
    mount.position.set(Number(exhibitX), 0, Number(exhibitZ));
    scene.add(mount);
    const support = furniture.get(exhibitAnchor)?.object;
    if (support) support.attach(mount);
    const stop = new THREE.Object3D();
    stop.position.set(Number(button.dataset.planX), 0, Number(button.dataset.planZ));
    scene.add(stop);
    const planSupport = furniture.get(button.dataset.planAnchor)?.object ?? support;
    if (planSupport) planSupport.attach(stop);
    displays.set(id, { ...display, stop, support, code });
  }

  return {
    markerAnchor(id, top) {
      const d = displays.get(id);
      return top ? d?.stop : d?.label;
    },
    inspection(id) {
      const d = displays.get(id);
      if (!d) return null;
      // Freeze a view of this assembly in its own coordinates. Geometry and materials
      // are shared with the room. Nothing in the editable scene is moved or reparented.
      const group = new THREE.Group();
      d.mount.updateWorldMatrix(true, true);
      const inverse = d.mount.matrixWorld.clone().invert();
      function copyMeshes(object) {
        if (object.userData.station && object !== d.mount) return;
        if (object.isMesh) {
          const copy = new THREE.Mesh(object.geometry, object.material);
          copy.matrix.multiplyMatrices(inverse, object.matrixWorld);
          copy.matrixAutoUpdate = false;
          group.add(copy);
        }
        for (const child of object.children) copyMeshes(child);
      }
      copyMeshes(d.mount);
      const bounds = new THREE.Box3().setFromObject(group);
      if (d.support) {
        d.support.updateWorldMatrix(true, true);
        // Include the original support once. Neighboring exhibits do not fill the close-up.
        for (const part of d.support.children) if (!part.userData.station) copyMeshes(part);
      }
      return { group, bounds, azimuth: d.azimuth, code: d.code };
    },
    setVisible(visible) {
      for (const { mount } of displays.values()) mount.visible = visible;
    },
    pick(clientX, clientY, camera, canvas) {
      const rect = canvas.getBoundingClientRect();
      point.set((clientX - rect.left) / rect.width * 2 - 1, 1 - (clientY - rect.top) / rect.height * 2);
      raycaster.setFromCamera(point, camera);
      // The nearest visible mesh wins, including walls and furniture in front of a station.
      const meshes = [];
      scene.traverseVisible((object) => { if (object.isMesh) meshes.push(object); });
      return raycaster.intersectObjects(meshes, false)[0]?.object.userData.exhibitId;
    },
  };
}

import * as THREE from './vendor/three.module.min.js';
import { createEquipmentKit, batchEquipment } from './equipment-kit.js';
import { buildWorkstation } from './equipment-workstations.js';
import { buildCareStation } from './equipment-care.js';

// Each marker is relative to its station on the floor in the photographed layout.
// The angle is the first visitor-facing view in the individual equipment viewer.
const kits = {
  iEar: [buildWorkstation, [0, 1.63, .04], -2.85],
  TonView: [buildWorkstation, [0, 1.6, .05], 2.88],
  SmartPTR: [buildCareStation, [.24, 1.87, .77], 2.18],
  ToFCare: [buildCareStation, [2.50, 1.75, -.73], -1.90],
  PsychiView: [buildCareStation, [.78, 1.40, 1.26], -2.85],
  iSLM: [buildWorkstation, [0, 1.60, -.01], -1.85],
  iOP: [buildWorkstation, [0, 1.50, 0], -2.05],
  iMirror: [buildCareStation, [.25, 1.88, .60], -2.05],
};

export function createEquipmentFactory() {
  const kit = createEquipmentKit();
  return (code) => {
    const spec = kits[code];
    if (!spec) return null;
    const [build, pin, azimuth] = spec;
    const mount = new THREE.Group();
    mount.name = code;
    build(code, mount, kit);
    batchEquipment(mount);
    const label = new THREE.Object3D();
    label.position.set(...pin);
    mount.add(label);
    return { mount, label, azimuth };
  };
}

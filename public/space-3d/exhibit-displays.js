import * as THREE from './vendor/three.module.min.js';

// Render the equipment or system figure at its original aspect ratio. The physical board
// is portrait, while many of the research figures are wide diagrams or device photos.
function makeProjectFace(id, code, url, redraw) {
  const panel = document.createElement('canvas');
  panel.width = 384;
  panel.height = 544;
  const ctx = panel.getContext('2d');
  if (!ctx) return new THREE.MeshBasicMaterial({ color: '#dbeafe' });
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, panel.width, panel.height);
  ctx.fillStyle = '#183f65';
  ctx.fillRect(0, 0, panel.width, 112);
  ctx.fillStyle = '#d8ebfa';
  ctx.font = 'bold 18px system-ui';
  ctx.fillText('iCPS LAB', 24, 33);
  ctx.fillStyle = 'white';
  ctx.font = 'bold 40px system-ui';
  ctx.fillText(code, 22, 86, 340);
  ctx.fillStyle = 'white';
  ctx.fillRect(16, 129, 352, 340);
  ctx.fillStyle = '#183f65';
  ctx.font = 'bold 26px system-ui';
  ctx.fillText(id.padStart(2, '0'), 24, 514);
  const texture = new THREE.CanvasTexture(panel);
  texture.colorSpace = THREE.SRGBColorSpace;
  const image = new Image();
  image.onload = () => {
    const scale = Math.min(340 / image.naturalWidth, 326 / image.naturalHeight);
    const w = image.naturalWidth * scale, h = image.naturalHeight * scale;
    ctx.drawImage(image, (384 - w) / 2, 299 - h / 2, w, h);
    texture.needsUpdate = true;
    redraw();
  };
  image.src = url;
  return new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
}

// The floor plan locates each project. For furniture-mounted signs the initial world
// position is converted to a local mount before any saved furniture layout is loaded.
export function createExhibitDisplays(scene, stage, furniture, redraw) {
  const displays = new Map();
  const loader = new THREE.TextureLoader();
  const frame = new THREE.MeshStandardMaterial({ color: '#334155', roughness: .65, metalness: .22 });
  const base = new THREE.MeshStandardMaterial({ color: '#64748b', roughness: .65, metalness: .3 });
  const raycaster = new THREE.Raycaster();
  const point = new THREE.Vector2();

  function box(parent, material, w, h, d, y) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.y = y;
    parent.add(mesh);
    return mesh;
  }

  for (const button of stage.querySelectorAll('[data-exhibit-thumbnail]')) {
    const { exhibitOpen: id, exhibitX, exhibitY, exhibitZ, exhibitFacing, exhibitThumbnail, exhibitAnchor } = button.dataset;
    if (!exhibitThumbnail) continue;
    const mount = new THREE.Group();
    mount.position.set(Number(exhibitX), Number(exhibitY), Number(exhibitZ));
    mount.rotation.y = Number(exhibitFacing) || 0;
    scene.add(mount);
    const furnitureItem = furniture.get(exhibitAnchor)?.object;
    if (furnitureItem) furnitureItem.attach(mount);

    const bedside = exhibitAnchor === 'nearBed' || exhibitAnchor === 'farBed';
    const height = furnitureItem ? .8 : 1;
    const width = height * .707;
    const stand = new THREE.Group();
    // Attach the bedside poster at the headboard, leaving the mattress clear.
    if (bedside) stand.position.z = -1.06;
    mount.add(stand);
    const surfaceHeight = bedside ? .79 : exhibitAnchor === 'counter' ? .875 : exhibitAnchor === 'woodCabinet' ? .89 : 0;
    const support = Math.max(.03, Number(exhibitY) - height / 2 - surfaceHeight);
    box(stand, base, .035, support, .035, -height / 2 - support / 2);
    box(stand, base, bedside ? .15 : width * .64, .026, bedside ? .065 : .18, -height / 2 - support + .013);
    const backing = box(stand, frame, width + .032, height + .032, .038, 0);
    backing.userData.exhibitId = id;
    const surface = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    const geometry = new THREE.PlaneGeometry(width, height);
    const projectSide = button.dataset.exhibitFigure
      ? makeProjectFace(id, button.dataset.exhibitCode, button.dataset.exhibitFigure, redraw)
      : surface;
    // The aisle-facing side presents the project figure, with the research poster on the reverse.
    for (const side of [1, -1]) {
      const face = new THREE.Mesh(geometry, side === 1 ? projectSide : surface);
      face.position.z = side * .0205;
      if (side < 0) face.rotation.y = Math.PI;
      face.userData.exhibitId = id;
      stand.add(face);
    }
    loader.load(exhibitThumbnail, (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      surface.map = texture;
      surface.needsUpdate = true;
      redraw();
    }, undefined, () => { /* The catalogue still provides the description and full poster. */ });
    const label = new THREE.Object3D();
    label.position.y = height / 2 + .13;
    stand.add(label);
    displays.set(id, { mount, label });
  }

  return {
    markerAnchor(id, top) {
      const display = displays.get(id);
      return top ? display?.mount : display?.label;
    },
    setVisible(visible) {
      for (const { mount } of displays.values()) mount.visible = visible;
    },
    pick(clientX, clientY, camera, canvas) {
      const rect = canvas.getBoundingClientRect();
      point.set((clientX - rect.left) / rect.width * 2 - 1, 1 - (clientY - rect.top) / rect.height * 2);
      raycaster.setFromCamera(point, camera);
      // Check visible room geometry too so a covered poster cannot be selected through a wall.
      const meshes = [];
      scene.traverseVisible((object) => { if (object.isMesh) meshes.push(object); });
      return raycaster.intersectObjects(meshes, false)[0]?.object.userData.exhibitId;
    },
  };
}

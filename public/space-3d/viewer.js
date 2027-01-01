import * as THREE from './vendor/three.module.min.js';
import { buildArchitecture } from './architecture.js';
import { buildFurniture } from './furniture.js';
import { createPlacement } from './placement.js';
import { createExhibitTour } from './exhibit-tour.js';
import { createExhibitDisplays } from './exhibit-displays.js';
import { createStudio } from './studio.js';
import { bindWalkControls } from './walk-controls.js';

const english = document.getElementById('space-viewer').dataset.lang === 'en';
const copy = english ? {
  furnitureNames: {
    '接待櫃臺': 'Reception counter',
    '移動電視': 'Mobile TV',
    '灰色隔板': 'Gray partition',
    '靠內側病床': 'Far bed',
    '靠入口病床': 'Bed by the entrance',
    '木紋矮櫃': 'Wood cabinet',
    '隱私簾': 'Privacy curtain',
    '洗手盆': 'Washbasin',
    '馬桶': 'Toilet',
    '入口工作臺': 'Entrance workbench',
    '櫃檯座椅': 'Counter chair',
    '展示板': 'Display board',
  },
  outside: ': outside the room boundary',
  overlaps: (label) => ': overlaps ' + label,
  modelLabel: 'Interactive 3D room model',
  placementLabel: 'Top view with draggable furniture',
  topLabel: 'Interactive top view of the room',
  orbitPointer: 'Drag to rotate. Scroll to zoom.',
  orbitTouch: 'Drag with one finger to rotate. Pinch to zoom.',
  indoorPointer: 'Drag to turn · Click the floor to move',
  indoorTouch: 'Drag to turn · Tap the floor to move',
  topPointer: 'Drag to pan · Select a station',
  topTouch: 'Drag with one finger to pan. Pinch to zoom.',
  editPointer: 'Drag furniture to move it, or drag an empty area to pan. Use the arrow keys for small adjustments.',
  editTouch: 'Drag furniture to move it, or drag an empty area to pan. Pinch to zoom.',
  preview: 'Preview draft',
  returnToEditor: 'Back to editing',
  previewing: 'Previewing your draft. Visitors see the published layout.',
  invalidAngle: 'Enter a valid angle.',
  imported: 'Layout imported as a draft.',
  badFile: 'Choose a valid room layout JSON file.',
  restored: 'Original furniture positions restored in the draft.',
  unavailableLayout: 'The published layout could not be loaded. The model is showing its original layout.',
  refreshFailed: 'The published layout could not be refreshed. The model is showing the last layout it loaded.',
  sessionCheckFailed: 'Editing access could not be verified. Please try again.',
  wrongPassword: 'Incorrect password. Please try again.',
  rateLimited: 'Too many attempts. Please try again later.',
  loginFailed: 'Unable to sign in for editing. Please try again.',
  networkFailed: 'Could not connect. Please try again.',
  signInToPublish: 'Enter the shared password to publish.',
  expired: 'Your editing session expired. Enter the password again to publish.',
  draftSaved: 'Your draft is saved in this tab.',
  draftInMemory: 'Your draft is available while this page stays open.',
  publishedChanged: 'A newer layout is published. Reload the page to review it. Your draft stays in this tab.',
  publishedChangedInMemory: 'A newer layout is published. Keep this page open to retain the draft and review the newer layout in a separate tab.',
  savedFromOlder: 'This tab has a draft based on an earlier layout. Load it to review all its furniture positions before publishing.',
  draftApplied: 'Saved draft loaded. Review the furniture positions before publishing.',
  publishing: 'Publishing layout…',
  publishFailed: 'The layout could not be published. Your draft is still available.',
  published: 'Layout published. Visitors see it when they open or reload the tour.',
  logoutFailed: 'Could not sign out. Please try again.',
  contextLost: 'The 3D display was interrupted. Waiting for it to recover.',
  noWebGL: 'The 3D display could not start. Open this page in a browser with WebGL 2 support.',
} : {
  furnitureNames: {},
  outside: '超出牆線',
  overlaps: (label) => '與' + label + '重疊',
  modelLabel: '可旋轉的房間 3D 模型',
  placementLabel: '可拖曳家具的俯視配置',
  topLabel: '可平移的房間俯視圖',
  orbitPointer: '拖曳旋轉 · 滾輪縮放',
  orbitTouch: '單指拖曳旋轉，雙指縮放。',
  indoorPointer: '拖曳轉向 · 點地板移動',
  indoorTouch: '拖曳轉向 · 點地板移動',
  topPointer: '拖曳平移 · 點選編號探索作品',
  topTouch: '單指拖曳平移，雙指縮放。',
  editPointer: '拖曳家具可移動，拖曳空地可平移。選取家具後可用方向鍵微調。',
  editTouch: '單指拖曳家具可移動，拖曳空地可平移，雙指可縮放。',
  preview: '預覽草稿',
  returnToEditor: '返回家具編輯',
  previewing: '正在預覽草稿。訪客仍會看到已發布的配置。',
  invalidAngle: '請輸入有效的旋轉角度。',
  imported: '已載入配置作為草稿。',
  badFile: '請選取有效的房間配置 JSON 檔。',
  restored: '草稿中的家具已恢復原位。',
  unavailableLayout: '目前無法載入公開配置，正在顯示模型的原始擺法。',
  refreshFailed: '目前無法更新公開配置，正在顯示上次讀取的擺法。',
  sessionCheckFailed: '目前無法確認編輯權限，請再試一次。',
  wrongPassword: '密碼有誤，請再試一次。',
  rateLimited: '嘗試次數過多，請稍後再試。',
  loginFailed: '目前無法登入編輯，請稍後再試。',
  networkFailed: '目前無法連線，請稍後再試。',
  signInToPublish: '請輸入共享密碼以發布配置。',
  expired: '編輯登入已逾時，請重新輸入密碼再發布。',
  draftSaved: '草稿已保留在這個分頁。',
  draftInMemory: '草稿在此頁保持開啟時仍可使用。',
  publishedChanged: '公開配置已有新版。請重新整理查看新版，草稿會保留在這個分頁。',
  publishedChangedInMemory: '公開配置已有新版。請保持本頁開啟以保留草稿，並另開分頁查看新版。',
  savedFromOlder: '這個分頁保有根據先前版本編輯的草稿。載入後，請確認整份家具擺法再發布。',
  draftApplied: '已載入保留草稿，請確認家具擺法再發布。',
  publishing: '正在發布配置…',
  publishFailed: '目前無法發布配置，草稿仍可使用。',
  published: '配置已發布。訪客開啟或重新整理導覽頁即可看到新版。',
  logoutFailed: '目前無法登出，請稍後再試。',
  contextLost: '3D 顯示暫時中斷，正在等待瀏覽器恢復。',
  noWebGL: '無法啟動 3D 顯示。請用支援 WebGL 2 的瀏覽器開啟。',
};

const draftKey = 'icps-space-3d:draft-v1';
const stage = document.getElementById('room-stage');
const canvas = document.getElementById('room-canvas');
const status = document.getElementById('viewer-status');
const hud = document.getElementById('tour-hud');
const walkPad = document.getElementById('walk-pad');
const blockedHint = document.querySelector('#view-hint .walk-blocked');
const viewPicker = document.getElementById('view-picker');
const exhibitTour = createExhibitTour(stage);
const pointerHint = document.getElementById('pointer-hint');
const touchHint = document.getElementById('touch-hint');
const layoutUI = {
  button: document.getElementById('layout-mode'),
  editor: document.getElementById('editor-tools'),
  tools: document.getElementById('layout-tools'),
  item: document.getElementById('layout-item'),
  angle: document.getElementById('layout-angle'),
  left: document.getElementById('layout-left'),
  right: document.getElementById('layout-right'),
  save: document.getElementById('layout-save'),
  preview: document.getElementById('layout-preview'),
  restoreDraft: document.getElementById('layout-restore-draft'),
  exit: document.getElementById('layout-exit'),
  open: document.getElementById('layout-open'),
  file: document.getElementById('layout-file'),
  reset: document.getElementById('layout-reset'),
  overlay: document.getElementById('layout-overlay'),
  warning: document.getElementById('layout-warning'),
  message: document.getElementById('layout-message'),
};
const editorUI = {
  dialog: document.getElementById('editor-login'),
  form: document.getElementById('editor-login-form'),
  password: document.getElementById('editor-password'),
  error: document.getElementById('editor-login-error'),
  cancel: document.getElementById('editor-login-cancel'),
  submit: document.getElementById('editor-login-submit'),
  logout: document.getElementById('editor-logout'),
  publicStatus: document.getElementById('public-view-status'),
};

const room = { halfWidth: 3.5, halfDepth: 5.275, height: 2.92 };
const overview = { azimuth: -2.54, polar: 0.88, zoom: 1, fov: 40 };
const layoutOverview = { x: 0, z: 0, zoom: 1 };
const orbitTarget = new THREE.Vector3(0, 0.49, 0);
const worldUp = new THREE.Vector3(0, 1, 0);
const roomCorners = [];
const exteriorWidth = room.halfWidth + 0.16;
const exteriorDepth = room.halfDepth + 0.16;
for (const x of [-exteriorWidth, exteriorWidth]) {
  for (const y of [-0.19, room.height + 0.06]) {
    for (const z of [-exteriorDepth, exteriorDepth]) {
      roomCorners.push(new THREE.Vector3(x, y, z).sub(orbitTarget));
    }
  }
}

function sightline(position, aim) {
  const eye = new THREE.Vector3(...position);
  const direction = new THREE.Vector3(...aim).sub(eye).normalize();
  return {
    eye,
    yaw: Math.atan2(direction.x, direction.z),
    pitch: Math.asin(direction.y),
    fov: 51,
  };
}

const stations = {
  entrance: sightline([.18, 1.47, -4.03], [-.17, 1.02, 3.12]),
  counter: sightline([1.76, 1.57, -3.05], [1.82, 0.84, 0.89]),
  bedside: sightline([-.21, 1.52, 1.02], [-2.18, .94, 2.89]),
};

const state = {
  mode: 'indoor',
  station: 'entrance',
  orbit: { ...overview },
  layout: { ...layoutOverview },
  view: Object.fromEntries(Object.entries(stations).map(([name, pose]) => [name, { ...pose }])),
};

function showStatus(message) {
  status.textContent = message;
  status.hidden = false;
  hud.hidden = true;
  exhibitTour.hide();
}

function readBrowserDraft() {
  try {
    const draft = JSON.parse(sessionStorage.getItem(draftKey));
    if (!draft || typeof draft.layout !== 'string') return null;
    if (draft.revision === null || (Number.isSafeInteger(draft.revision) && draft.revision >= 0)) return draft;
  } catch {
    // The model remains usable when draft storage is unavailable.
  }
  return null;
}

function warnBeforeLeaving(event) {
  event.preventDefault();
  event.returnValue = true;
}

function orbitNormal(azimuth, polar) {
  const horizontal = Math.sin(polar);
  return new THREE.Vector3(horizontal * Math.sin(azimuth), Math.cos(polar), horizontal * Math.cos(azimuth));
}

function frameRoom(aspect, normal) {
  const right = new THREE.Vector3().crossVectors(worldUp, normal).normalize();
  const up = new THREE.Vector3().crossVectors(normal, right);
  const vertical = Math.tan(THREE.MathUtils.degToRad(overview.fov / 2)) * 0.9;
  const horizontal = vertical * aspect;
  return Math.max(...roomCorners.map((corner) => {
    const width = Math.abs(corner.dot(right)) / horizontal;
    const height = Math.abs(corner.dot(up)) / vertical;
    return corner.dot(normal) + Math.max(width, height);
  }));
}

function startViewer() {
  const scene = new THREE.Scene();
  const inspectionScene = new THREE.Scene();
  inspectionScene.userData.showcase = true;
  const studio = createStudio(canvas, scene, inspectionScene);
  const { renderer } = studio;
  const camera = new THREE.PerspectiveCamera(overview.fov, 1, 0.045, 100);
  const layoutCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.045, 50);
  layoutCamera.up.set(0, 0, 1);
  const { fixed, roof, walls } = buildArchitecture();
  const furniture = buildFurniture();
  scene.add(fixed, roof, ...Object.values(walls), furniture);
  const placement = createPlacement(furniture, room, copy);
  const originalLayout = placement.serialize();
  const layoutItems = new Map(placement.items.map((item) => [item.id, item]));
  const displays = createExhibitDisplays(scene, stage, layoutItems);
  let inspected = null, returnMode = 'orbit';
  const inspectOrbit = { azimuth: 0, polar: 1.21, zoom: 1 };
  const counter = layoutItems.get('counter').object;
  const counterStart = { position: counter.position.clone(), yaw: counter.rotation.y };
  const overlayContext = layoutUI.overlay.getContext('2d');
  const selectionOutlineColor = getComputedStyle(stage).getPropertyValue('--tour-accent').trim() || '#1e40af';
  for (const { id, label } of placement.items) layoutUI.item.add(new Option(label, id));

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(45, 45),
    new THREE.ShadowMaterial({ color: 0x425249, opacity: 0.18 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.212;
  ground.receiveShadow = true;
  scene.add(ground);

  let width = 0;
  let height = 0;
  let orbitRadius = 1;
  let framePending = false;
  let selection = null;
  let warnings = placement.report();
  let layoutNotice = '';
  let loadRequest = 0;
  let layoutGesture = null;
  let publishedLoad = Promise.resolve();
  const shared = {
    revision: null,
    published: originalLayout,
    draft: readBrowserDraft(),
    draftStored: true,
    authenticated: false,
    inEditor: false,
    saving: false,
    signingOut: false,
    entering: false,
    conflicted: false,
    loginRequest: 0,
  };
  const indoorPoses = new Map();
  const aim = new THREE.Vector3();
  const offset = new THREE.Vector3();

  function layoutHalfHeight(aspect) {
    // Reserve the toolbar and catalogue row on narrow displays. The far bed
    // pin must stay below the reset button, including on a short phone.
    const margin = width < 660 ? 65 : 0;
    const depth = room.halfDepth * height / Math.max(1, height - 2 * margin);
    const fit = Math.max(room.halfDepth + .72, depth, (room.halfWidth + .54) / aspect);
    return fit * state.layout.zoom;
  }

  function layoutUnitsPerPixel(viewWidth, viewHeight) {
    return 2 * layoutHalfHeight(viewWidth / viewHeight) / viewHeight;
  }

  function layoutPoint(clientX, clientY) {
    const bounds = canvas.getBoundingClientRect();
    const units = layoutUnitsPerPixel(bounds.width, bounds.height);
    return {
      x: state.layout.x - (clientX - bounds.left - bounds.width / 2) * units,
      z: state.layout.z - (clientY - bounds.top - bounds.height / 2) * units,
    };
  }

  function placeLayoutCamera() {
    const aspect = width / height;
    const halfHeight = layoutHalfHeight(aspect);
    const { x, z } = state.layout;
    layoutCamera.left = -halfHeight * aspect;
    layoutCamera.right = halfHeight * aspect;
    layoutCamera.top = halfHeight;
    layoutCamera.bottom = -halfHeight;
    layoutCamera.position.set(x, 22, z);
    layoutCamera.lookAt(x, 0, z);
    layoutCamera.updateProjectionMatrix();
    for (const wall of Object.values(walls)) wall.visible = true;
    return layoutCamera;
  }

  function safeEye(preferred) {
    const margin = 0.19;
    const edgeX = room.halfWidth - margin;
    const edgeZ = room.halfDepth - margin;
    const x = THREE.MathUtils.clamp(preferred.x, -edgeX, edgeX);
    const z = THREE.MathUtils.clamp(preferred.z, -edgeZ, edgeZ);
    if (placement.isClear(x, z, margin)) return new THREE.Vector3(x, preferred.y, z);
    for (const radius of [0.28, 0.52, 0.8, 1.14, 1.6, 2.2, 3.15]) {
      for (let step = 0; step < 12; step++) {
        const angle = step * Math.PI / 6;
        const nextX = x + radius * Math.cos(angle);
        const nextZ = z + radius * Math.sin(angle);
        if (placement.isClear(nextX, nextZ, margin)) return new THREE.Vector3(nextX, preferred.y, nextZ);
      }
    }
    return stations.entrance.eye.clone();
  }

  function indoorPose(station) {
    const saved = indoorPoses.get(station);
    if (saved) return saved;
    const eye = stations[station].eye.clone();
    let yawOffset = 0;
    if (station === 'counter') {
      yawOffset = counter.rotation.y - counterStart.yaw;
      eye.sub(counterStart.position).applyAxisAngle(worldUp, yawOffset).add(counter.position);
    }
    const pose = { eye: safeEye(eye), yawOffset };
    indoorPoses.set(station, pose);
    return pose;
  }

  // Floor taps and the walking pad use the same swept footprint. Small steps
  // keep movement from skipping through partitions on a slow frame.
  function clearDestination(start, dx, dz) {
    const end = start.clone();
    const steps = Math.ceil(Math.hypot(dx, dz) / .08);
    for (let i = 1; i <= steps; i++) {
      const x = start.x + dx * i / steps;
      const z = start.z + dz * i / steps;
      if (!placement.isClear(x, z, .21)) break;
      end.set(x, start.y, z);
    }
    return end;
  }

  let walkFrame, blockedTimer;
  function clearWalkHint() {
    clearTimeout(blockedTimer);
    blockedHint.hidden = true;
  }

  function showBlockedHint() {
    clearTimeout(blockedTimer);
    blockedHint.hidden = false;
    blockedTimer = setTimeout(clearWalkHint, 1600);
  }

  const stopPad = bindWalkControls({
    pad: walkPad, canvas,
    active: () => state.mode === 'indoor' && status.hidden && !viewPicker.open && !document.querySelector('dialog[open]'),
    start() {
      cancelAnimationFrame(walkFrame);
      clearWalkHint();
      walkPad.classList.add('used');
    },
    move(forward, right) {
      const pose = indoorPose(state.station);
      const yaw = state.view[state.station].yaw + pose.yawOffset;
      // In this room yaw zero looks along +Z, so screen right points to -X.
      const sin = Math.sin(yaw), cos = Math.cos(yaw);
      const end = clearDestination(pose.eye, forward * sin - right * cos, forward * cos + right * sin);
      if (pose.eye.equals(end)) {
        showBlockedHint();
        return false;
      }
      pose.eye.copy(end);
      scheduleDraw(true);
      return true;
    },
    finish() {
      clearTimeout(refineTimer);
      moving = false;
      scheduleDraw();
    },
  });

  function stopWalking() {
    cancelAnimationFrame(walkFrame);
    stopPad();
    clearWalkHint();
  }

  function walkTo(target) {
    const pose = indoorPose(state.station);
    const start = pose.eye.clone();
    const end = clearDestination(start, target.x - start.x, target.z - start.z);
    const length = start.distanceTo(end);
    if (length < .06) {
      showBlockedHint();
      return;
    }
    walkPad.classList.add('used');
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : Math.min(800, 220 + length * 134);
    const began = performance.now();
    function step(now) {
      const t = duration ? THREE.MathUtils.clamp((now - began) / duration, 0, 1) : 1;
      pose.eye.lerpVectors(start, end, t * t * (3 - 2 * t));
      scheduleDraw(t < 1);
      if (t < 1) walkFrame = requestAnimationFrame(step);
    }
    walkFrame = requestAnimationFrame(step);
  }

  function placeCamera() {
    const indoors = state.mode === 'indoor';
    roof.visible = indoors;
    ground.visible = state.mode === 'orbit';
    if (state.mode === 'layout' || state.mode === 'top') return placeLayoutCamera();

    if (indoors) {
      const view = state.view[state.station];
      const pose = indoorPose(state.station);
      const yaw = view.yaw + pose.yawOffset;
      camera.position.copy(pose.eye);
      const horizontal = Math.cos(view.pitch);
      aim.set(horizontal * Math.sin(yaw), Math.sin(view.pitch), horizontal * Math.cos(yaw));
      camera.lookAt(aim.add(camera.position));
      // Portrait screens get a wider vertical frame so the indoor station stays usable.
      const portraitFactor = Math.sqrt(Math.min(1, Math.max(.39, camera.aspect / 1.63)));
      const vertical = Math.atan(Math.tan(THREE.MathUtils.degToRad(view.fov / 2)) / portraitFactor);
      camera.fov = THREE.MathUtils.radToDeg(2 * vertical);
    } else {
      const { azimuth, polar, zoom, fov } = state.orbit;
      const normal = orbitNormal(azimuth, polar);
      const fit = Math.max(orbitRadius, frameRoom(camera.aspect, normal));
      offset.copy(normal).multiplyScalar(fit * zoom);
      camera.position.copy(orbitTarget).add(offset);
      camera.lookAt(orbitTarget);
      camera.fov = fov;
    }

    // In overview only, cut away the walls between the eye and the room.
    const cutX = room.halfWidth + 0.06;
    const cutZ = room.halfDepth + 0.06;
    walls.east.visible = indoors || camera.position.x <= cutX;
    walls.west.visible = indoors || camera.position.x >= -cutX;
    walls.entry.visible = indoors || camera.position.z >= -cutZ;
    walls.rear.visible = indoors || camera.position.z <= cutZ;
    camera.updateProjectionMatrix();
    return camera;
  }

  function drawLayoutOutline() {
    if (!overlayContext) return;
    const overlay = layoutUI.overlay;
    overlayContext.setTransform(overlay.width / width, 0, 0, overlay.height / height, 0, 0);
    overlayContext.clearRect(0, 0, width, height);
    const units = layoutUnitsPerPixel(width, height);
    const highlighted = new Set(warnings.keys());
    if (selection) highlighted.add(selection);

    overlayContext.lineJoin = 'round';
    for (const id of highlighted) {
      const outline = placement.outline(id);
      if (outline.length < 3) continue;
      overlayContext.beginPath();
      outline.forEach(({ x, z }, index) => {
        const pixelX = width / 2 + (state.layout.x - x) / units;
        const pixelZ = height / 2 + (state.layout.z - z) / units;
        if (index === 0) overlayContext.moveTo(pixelX, pixelZ);
        else overlayContext.lineTo(pixelX, pixelZ);
      });
      overlayContext.closePath();
      overlayContext.strokeStyle = '#ffffff';
      overlayContext.lineWidth = id === selection ? 5.5 : 4;
      overlayContext.stroke();
      overlayContext.strokeStyle = warnings.has(id) ? '#b6262d' : selectionOutlineColor;
      overlayContext.lineWidth = id === selection ? 3 : 2.25;
      overlayContext.stroke();
    }
  }

  // Draw a lighter pass during gestures and refine once the view settles.
  let refineTimer, moving = false;

  function draw() {
    framePending = false;
    const nextWidth = stage.clientWidth;
    const nextHeight = stage.clientHeight;
    if (!nextWidth || !nextHeight || renderer.getContext().isContextLost()) return;
    if (width !== nextWidth || height !== nextHeight) {
      width = nextWidth;
      height = nextHeight;
      studio.resize(width, height);
      layoutUI.overlay.width = canvas.width;
      layoutUI.overlay.height = canvas.height;
      camera.aspect = width / height;
      orbitRadius = frameRoom(camera.aspect, orbitNormal(overview.azimuth, overview.polar));
    }
    if (state.mode === 'inspect' && inspected) {
      const normal = orbitNormal(inspectOrbit.azimuth, inspectOrbit.polar);
      const halfFov = THREE.MathUtils.degToRad(37) / 2;
      const limitingFov = Math.min(halfFov, Math.atan(Math.tan(halfFov) * camera.aspect));
      const safeFrame = (height < 460 && camera.aspect < 1.6) ? 1.17 : 1;
      const distance = inspected.radius * safeFrame / Math.sin(limitingFov) * inspectOrbit.zoom;
      camera.position.copy(inspected.target).addScaledVector(normal, distance);
      camera.lookAt(inspected.target);
      camera.fov = 37;
      camera.updateProjectionMatrix();
      studio.render(inspectionScene, camera, !moving);
      status.hidden = true;
      hud.hidden = false;
      return;
    }
    const activeCamera = placeCamera();
    displays.setVisible(state.mode !== 'layout');
    studio.render(scene, activeCamera, !moving);
    status.hidden = true;
    hud.hidden = false;
    if (state.mode === 'layout') drawLayoutOutline();
    else exhibitTour.update(activeCamera, width, height, displays, state.mode);
  }

  function redraw() {
    try {
      draw();
    } catch (error) {
      unavailable(error);
    }
  }

  function scheduleDraw(interactive = false) {
    if (interactive === true) {
      moving = true;
      clearTimeout(refineTimer);
      refineTimer = setTimeout(() => {
        moving = false;
        scheduleDraw();
      }, 130);
    }
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(redraw);
  }

  function layoutFeedback() {
    const editing = state.mode === 'layout';
    const id = warnings.has(selection) ? selection : warnings.keys().next().value;
    const warning = id ? `${layoutItems.get(id).label}${warnings.get(id)[0]}` : '';
    if (layoutUI.warning.textContent !== warning) layoutUI.warning.textContent = warning;
    layoutUI.warning.hidden = !editing || !warning;
    let message = layoutNotice;
    if (!message && shared.inEditor) {
      if (!editing) message = copy.previewing;
      else if (shared.draft?.revision !== shared.revision && shared.draft) message = copy.savedFromOlder;
      else if (shared.draft) message = shared.draftStored ? copy.draftSaved : copy.draftInMemory;
    }
    if (layoutUI.message.textContent !== message) layoutUI.message.textContent = message;
    layoutUI.message.hidden = !shared.inEditor || !message;
  }

  function showLayoutNotice(message, error = false) {
    layoutNotice = message;
    layoutUI.message.dataset.kind = error ? 'error' : 'info';
    layoutFeedback();
  }

  function syncSelection() {
    const locked = shared.saving || shared.signingOut;
    layoutUI.item.value = selection ?? '';
    layoutUI.left.disabled = locked || !selection;
    layoutUI.right.disabled = locked || !selection;
    layoutUI.angle.disabled = locked || !selection;
    layoutUI.angle.value = selection ? Number(placement.getAngle(selection).toFixed(3)) : '';
  }

  function selectFurniture(id) {
    selection = layoutItems.has(id) ? id : null;
    syncSelection();
    layoutFeedback();
    scheduleDraw();
  }

  function syncEditorActions() {
    const locked = shared.saving || shared.signingOut;
    const hasDraft = shared.draft?.revision === shared.revision;
    layoutUI.save.disabled = locked || shared.conflicted || shared.revision === null || !hasDraft;
    layoutUI.item.disabled = locked;
    layoutUI.open.disabled = locked;
    layoutUI.reset.disabled = locked;
    layoutUI.exit.disabled = locked;
    layoutUI.restoreDraft.disabled = locked || shared.conflicted;
    layoutUI.restoreDraft.hidden = !shared.draft || hasDraft;
    editorUI.logout.disabled = locked;
  }

  function writeBrowserDraft(draft) {
    shared.draft = draft;
    try {
      if (draft) sessionStorage.setItem(draftKey, JSON.stringify(draft));
      else sessionStorage.removeItem(draftKey);
      shared.draftStored = true;
    } catch {
      shared.draftStored = false;
    }
    if (draft && !shared.draftStored) window.addEventListener('beforeunload', warnBeforeLeaving);
    else window.removeEventListener('beforeunload', warnBeforeLeaving);
  }

  function furnitureChanged({ draft = false } = {}) {
    stopWalking();
    if (draft) {
      const layout = placement.serialize();
      writeBrowserDraft(layout === shared.published ? null : { revision: shared.revision, layout });
    }
    warnings = placement.report();
    indoorPoses.clear();
    renderer.shadowMap.needsUpdate = true;
    syncEditorActions();
    layoutFeedback();
    scheduleDraw();
  }

  function moveFurniture(id, x, z) {
    if (shared.saving || shared.signingOut) return;
    const { position } = layoutItems.get(id).object;
    x = THREE.MathUtils.clamp(x, -100, 100);
    z = THREE.MathUtils.clamp(z, -100, 100);
    if (position.x === x && position.z === z) return;
    placement.move(id, x, z);
    if (!shared.conflicted && layoutUI.message.dataset.kind !== 'error') showLayoutNotice('');
    furnitureChanged({ draft: true });
  }

  function setFurnitureAngle(degrees) {
    if (!selection || shared.saving || shared.signingOut) return;
    if (!Number.isFinite(degrees)) {
      syncSelection();
      showLayoutNotice(copy.invalidAngle, true);
      return;
    }
    placement.setAngle(selection, degrees);
    syncSelection();
    if (!shared.conflicted) showLayoutNotice('');
    furnitureChanged({ draft: true });
  }

  async function loadPlacement() {
    const file = layoutUI.file.files?.[0];
    layoutUI.file.value = '';
    if (!file || shared.saving || shared.signingOut) return;
    const request = ++loadRequest;
    try {
      if (file.size > 32 * 1024) throw new RangeError('Layout file exceeds size limit');
      const contents = await file.text();
      if (request !== loadRequest || !shared.inEditor) return;
      placement.load(contents);
      syncSelection();
      if (!shared.conflicted) showLayoutNotice(copy.imported);
      furnitureChanged({ draft: true });
    } catch {
      if (request !== loadRequest || !shared.inEditor) return;
      showLayoutNotice(copy.badFile, true);
    }
  }

  function siteRequest(resource, method = 'GET', payload) {
    return fetch('/api/space-3d?resource=' + resource, {
      method,
      credentials: 'same-origin',
      cache: 'no-store',
      headers: payload === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: payload === undefined ? undefined : JSON.stringify(payload),
      signal: typeof AbortSignal.timeout === 'function' ? AbortSignal.timeout(12000) : undefined,
    });
  }

  function showPublicNotice(message) {
    editorUI.publicStatus.textContent = message;
    editorUI.publicStatus.hidden = !message;
  }

  async function loadPublishedPlacement(notice = '') {
    try {
      const response = await siteRequest('layout');
      if (!response.ok) throw new Error('Layout request failed');
      const { revision, layout } = await response.json();
      if (!Number.isSafeInteger(revision) || revision < 0) throw new Error('Invalid layout revision');
      const current = placement.serialize();
      if (layout === null) placement.restoreOriginal();
      else placement.load(JSON.stringify(layout));
      shared.revision = revision;
      shared.published = placement.serialize();
      shared.conflicted = false;
      showPublicNotice(notice);
      syncSelection();
      if (current !== shared.published) furnitureChanged();
    } catch {
      showPublicNotice(shared.revision === null ? copy.unavailableLayout : copy.refreshFailed);
    }
  }

  function editorError(message) {
    editorUI.error.textContent = message;
    editorUI.error.hidden = !message;
  }

  function openEditorLogin(message = '') {
    editorError(message);
    if (!editorUI.dialog.open) editorUI.dialog.showModal();
    editorUI.password.focus();
  }

  function restoreBrowserDraft() {
    if (!shared.inEditor || !shared.draft || shared.saving || shared.signingOut) return;
    try {
      placement.load(shared.draft.layout);
      syncSelection();
      showLayoutNotice(copy.draftApplied);
      furnitureChanged({ draft: true });
    } catch {
      writeBrowserDraft(null);
      showLayoutNotice(copy.badFile, true);
      syncEditorActions();
    }
  }

  function startEditor() {
    if (shared.inEditor) return;
    shared.inEditor = true;
    showLayoutNotice('');
    if (shared.revision !== null) showPublicNotice('');
    if (shared.draft?.layout === shared.published) writeBrowserDraft(null);
    if (shared.draft?.revision === shared.revision) restoreBrowserDraft();
    changeView('layout');
  }

  async function enterPlacementMode() {
    if (shared.inEditor) {
      if (state.mode !== 'layout' && !shared.conflicted) showLayoutNotice('');
      changeView('layout');
      return;
    }
    if (shared.entering || editorUI.dialog.open) return;
    shared.entering = true;
    try {
      await publishedLoad;
      const response = await siteRequest('session');
      shared.authenticated = response.ok && (await response.json()).authenticated === true;
      if (shared.authenticated) startEditor();
      else openEditorLogin(response.ok || response.status === 401 ? '' : copy.sessionCheckFailed);
    } catch {
      openEditorLogin(copy.sessionCheckFailed);
    } finally {
      shared.entering = false;
    }
  }

  async function signInEditor(event) {
    event.preventDefault();
    if (editorUI.submit.disabled) return;
    const password = editorUI.password.value;
    const request = ++shared.loginRequest;
    editorUI.password.value = '';
    editorUI.submit.disabled = true;
    editorError('');
    try {
      const response = await siteRequest('session', 'POST', { password });
      const authenticated = response.ok && (await response.json()).authenticated === true;
      if (request !== shared.loginRequest || !editorUI.dialog.open) return;
      if (response.status === 401) {
        editorError(copy.wrongPassword);
      } else if (response.status === 429) {
        editorError(copy.rateLimited);
      } else if (!authenticated) {
        editorError(copy.loginFailed);
      } else {
        shared.authenticated = true;
        editorUI.dialog.close();
        startEditor();
        return;
      }
    } catch {
      if (request === shared.loginRequest && editorUI.dialog.open) editorError(copy.networkFailed);
    } finally {
      if (request === shared.loginRequest) {
        editorUI.submit.disabled = false;
        if (editorUI.dialog.open) editorUI.password.focus();
      }
    }
  }

  async function savePublishedPlacement() {
    if (!shared.inEditor || layoutUI.save.disabled) return;
    if (!shared.authenticated) {
      openEditorLogin(copy.signInToPublish);
      return;
    }
    loadRequest++;
    layoutGesture = null;
    shared.saving = true;
    syncEditorActions();
    syncSelection();
    showLayoutNotice(copy.publishing);
    try {
      const layout = JSON.parse(placement.serialize());
      const response = await siteRequest('layout', 'PUT', { revision: shared.revision, layout });
      if (response.status === 401) {
        shared.authenticated = false;
        showLayoutNotice(copy.expired, true);
        openEditorLogin(copy.expired);
      } else if (response.status === 409) {
        shared.conflicted = true;
        showLayoutNotice(shared.draftStored ? copy.publishedChanged : copy.publishedChangedInMemory, true);
      } else if (!response.ok) {
        showLayoutNotice(copy.publishFailed, true);
      } else {
        const { revision, layout: saved } = await response.json();
        if (!Number.isSafeInteger(revision) || revision <= shared.revision) throw new Error('Invalid saved revision');
        if (saved) placement.load(JSON.stringify(saved));
        shared.revision = revision;
        shared.published = placement.serialize();
        writeBrowserDraft(null);
        showLayoutNotice(copy.published);
        furnitureChanged();
      }
    } catch {
      showLayoutNotice(copy.publishFailed, true);
    } finally {
      shared.saving = false;
      syncEditorActions();
      syncSelection();
    }
  }

  function exitEditor() {
    if (shared.saving) return;
    loadRequest++;
    shared.inEditor = false;
    selection = null;
    placement.load(shared.published);
    showLayoutNotice('');
    furnitureChanged();
    changeView('indoor', 'entrance');
    layoutUI.button.focus({ preventScroll: true });
    const notice = shared.draft ? (shared.draftStored ? copy.draftSaved : copy.draftInMemory) : '';
    showPublicNotice(notice);
    publishedLoad = loadPublishedPlacement(notice);
  }

  async function signOutEditor() {
    if (editorUI.logout.disabled) return;
    shared.signingOut = true;
    syncEditorActions();
    syncSelection();
    try {
      const response = await siteRequest('session', 'DELETE');
      if (!response.ok) throw new Error('Sign-out request failed');
      shared.authenticated = false;
      exitEditor();
    } catch {
      showLayoutNotice(copy.logoutFailed, true);
    } finally {
      shared.signingOut = false;
      syncEditorActions();
      syncSelection();
    }
  }

  function syncControls() {
    const indoors = state.mode === 'indoor';
    const editing = state.mode === 'layout';
    const fromAbove = state.mode === 'top';
    exhibitTour.sync(state.mode, state.station);
    walkPad.hidden = !indoors;
    layoutUI.button.setAttribute('aria-pressed', String(editing));
    layoutUI.editor.hidden = !shared.inEditor;
    layoutUI.tools.hidden = !editing;
    layoutUI.overlay.hidden = !editing;
    layoutUI.preview.textContent = editing ? copy.preview : copy.returnToEditor;
    canvas.setAttribute('aria-label', state.mode === 'inspect' ? inspected.code : editing ? copy.placementLabel : fromAbove ? copy.topLabel : copy.modelLabel);
    if (editing) {
      pointerHint.textContent = copy.editPointer;
      touchHint.textContent = copy.editTouch;
    } else if (indoors) {
      pointerHint.textContent = copy.indoorPointer;
      touchHint.textContent = copy.indoorTouch;
    } else if (fromAbove) {
      pointerHint.textContent = copy.topPointer;
      touchHint.textContent = copy.topTouch;
    } else {
      pointerHint.textContent = copy.orbitPointer;
      touchHint.textContent = copy.orbitTouch;
    }
    syncEditorActions();
    syncSelection();
    layoutFeedback();
  }

  function changeView(mode, station = state.station) {
    if (mode !== 'inspect' && inspected) {
      renderer.shadowMap.needsUpdate = true;
      inspected.group.removeFromParent();
      inspected = null;
    }
    if (shared.inEditor && mode !== 'layout' && mode !== state.mode && !shared.conflicted && !shared.saving) {
      showLayoutNotice('');
    }
    if (mode === 'layout' || state.mode === 'layout') renderer.shadowMap.needsUpdate = true;
    stopWalking();
    state.mode = mode;
    state.station = station;
    pointers.clear();
    layoutGesture = null;
    canvas.classList.remove('is-dragging');
    syncControls();
    scheduleDraw();
  }

  function resetView() {
    stopWalking();
    indoorPoses.delete(state.station);
    if (state.mode === 'inspect') Object.assign(inspectOrbit, { azimuth: inspected.azimuth, polar: 1.21, zoom: 1 });
    else if (state.mode === 'orbit') state.orbit = { ...overview };
    else if (state.mode === 'indoor') state.view[state.station] = { ...stations[state.station] };
    else state.layout = { ...layoutOverview };
    scheduleDraw();
  }

  function rotate(dx, dy) {
    const speed = 3.5 / Math.min(width || 640, height || 480);
    if (state.mode === 'orbit' || state.mode === 'inspect') {
      const orbit = state.mode === 'inspect' ? inspectOrbit : state.orbit;
      orbit.azimuth = THREE.MathUtils.euclideanModulo(orbit.azimuth - dx * speed, Math.PI * 2);
      orbit.polar = THREE.MathUtils.clamp(orbit.polar - dy * speed, 0.13, 1.42);
    } else {
      const view = state.view[state.station];
      view.yaw = THREE.MathUtils.euclideanModulo(view.yaw + dx * speed * 0.7, Math.PI * 2);
      view.pitch = THREE.MathUtils.clamp(view.pitch + dy * speed * 0.7, -1.15, 1.12);
    }
    scheduleDraw(true);
  }

  function panLayout(x, z) {
    state.layout.x = THREE.MathUtils.clamp(state.layout.x + x, -95, 95);
    state.layout.z = THREE.MathUtils.clamp(state.layout.z + z, -95, 95);
  }

  function zoom(logFactor, anchor) {
    const factor = Math.exp(THREE.MathUtils.clamp(logFactor, -0.6, 0.6));
    if (state.mode === 'inspect') {
      inspectOrbit.zoom = THREE.MathUtils.clamp(inspectOrbit.zoom * factor, .28, 2.25);
    } else if (state.mode === 'orbit') {
      state.orbit.zoom = THREE.MathUtils.clamp(state.orbit.zoom * factor, 0.48, 2.15);
    } else if (state.mode === 'indoor') {
      const view = state.view[state.station];
      view.fov = THREE.MathUtils.clamp(view.fov * factor, 34, 87);
    } else {
      const before = anchor ? layoutPoint(anchor.x, anchor.y) : null;
      state.layout.zoom = THREE.MathUtils.clamp(state.layout.zoom * factor, 0.34, 2.3);
      if (before) {
        const after = layoutPoint(anchor.x, anchor.y);
        panLayout(before.x - after.x, before.z - after.z);
      }
    }
    scheduleDraw(true);
  }

  const pointers = new Map();
  function pinchSpan() {
    const [first, second] = pointers.values();
    return Math.hypot(second.x - first.x, second.y - first.y);
  }

  function beginLayoutGesture(pointer) {
    const location = layoutPoint(pointer.x, pointer.y);
    const id = shared.saving || shared.signingOut ? null : placement.hitTest(location.x, location.z, selection);
    selectFurniture(id);
    if (!id) {
      layoutGesture = { kind: 'pan' };
      return;
    }
    const { x, z } = layoutItems.get(id).object.position;
    layoutGesture = { kind: 'item', id, x, z, offsetX: x - location.x, offsetZ: z - location.z };
  }

  function cancelLayoutGesture() {
    if (layoutGesture?.kind === 'item') {
      const { id, x, z } = layoutGesture;
      moveFurniture(id, x, z);
    }
    layoutGesture = null;
  }

  function dragLayout(previous, next) {
    if (layoutGesture?.kind === 'item') {
      const location = layoutPoint(next.x, next.y);
      const { id, offsetX, offsetZ } = layoutGesture;
      moveFurniture(id, location.x + offsetX, location.z + offsetZ);
    } else if (layoutGesture?.kind === 'pan') {
      panByPixels(next.x - previous.x, next.y - previous.y);
    }
  }

  function panByPixels(dx, dy) {
    const units = layoutUnitsPerPixel(width, height);
    panLayout(dx * units, dy * units);
    scheduleDraw(true);
  }

  let posterTap = null;
  canvas.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || pointers.size >= 2) return;
    stopWalking();
    canvas.focus({ preventScroll: true });
    const pointer = { x: event.clientX, y: event.clientY };
    posterTap = pointers.size === 0 && state.mode !== 'layout' && state.mode !== 'inspect' ? { ...pointer, id: event.pointerId } : null;
    pointers.set(event.pointerId, pointer);
    canvas.setPointerCapture(event.pointerId);
    canvas.classList.add('is-dragging');
    if (state.mode === 'layout') {
      if (pointers.size === 1) beginLayoutGesture(pointer);
      else cancelLayoutGesture();
    }
  });

  canvas.addEventListener('pointermove', (event) => {
    const previous = pointers.get(event.pointerId);
    if (!previous) return;
    const previousSpan = pointers.size === 2 ? pinchSpan() : null;
    const next = { x: event.clientX, y: event.clientY };
    if (posterTap && Math.hypot(next.x - posterTap.x, next.y - posterTap.y) > 5) posterTap = null;
    pointers.set(event.pointerId, next);
    if (previousSpan === null) {
      if (state.mode === 'layout') dragLayout(previous, next);
      else if (state.mode === 'top') panByPixels(next.x - previous.x, next.y - previous.y);
      else rotate(next.x - previous.x, next.y - previous.y);
    } else {
      const span = pinchSpan();
      if (span > 2 && previousSpan > 2) {
        const [first, second] = pointers.values();
        const center = { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 };
        zoom(Math.log(previousSpan / span), center);
      }
    }
  });

  function releasePointer(event) {
    if (!pointers.has(event.pointerId)) return;
    if (event.type === 'pointerup' && posterTap?.id === event.pointerId && state.mode !== 'layout') {
      const cameraForPick = state.mode === 'top' ? layoutCamera : camera;
      const hit = displays.hit(event.clientX, event.clientY, cameraForPick, canvas);
      const id = hit?.object.userData.exhibitId;
      if (id) exhibitTour.open(id, canvas);
      else if (state.mode === 'indoor' && hit?.object.parent === fixed && hit.point.y < .01) walkTo(hit.point);
    }
    posterTap = null;
    if (event.type === 'pointercancel' || event.type === 'lostpointercapture') cancelLayoutGesture();
    pointers.delete(event.pointerId);
    if (pointers.size === 0) {
      layoutGesture = null;
      canvas.classList.remove('is-dragging');
    }
  }

  for (const eventName of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(eventName, releasePointer);
  }

  canvas.addEventListener('wheel', (event) => {
    if (document.activeElement !== canvas || event.ctrlKey) return;
    event.preventDefault();
    const pixelsPerUnit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height : 1;
    zoom(event.deltaY * pixelsPerUnit * 0.00115, { x: event.clientX, y: event.clientY });
  }, { passive: false });

  const keyDirections = { ArrowLeft: [24, 0], ArrowRight: [-24, 0], ArrowUp: [0, 22], ArrowDown: [0, -22] };
  canvas.addEventListener('keydown', (event) => {
    if (Object.hasOwn(keyDirections, event.key)) {
      const [dx, dy] = keyDirections[event.key];
      if (state.mode === 'top') panByPixels(dx, dy);
      else if (state.mode !== 'layout') rotate(dx, dy);
      else if (selection) {
        const { x, z } = layoutItems.get(selection).object.position;
        const distance = event.shiftKey ? 0.02 : 0.1;
        moveFurniture(selection, x + Math.sign(dx) * distance, z + Math.sign(dy) * distance);
      }
    }
    else if (state.mode === 'layout' && event.key === 'Escape') selectFurniture(null);
    else if (event.key === '+' || event.key === '=') zoom(-0.15);
    else if (event.key === '-' || event.key === '_') zoom(0.15);
    else if (event.key === 'Home') resetView();
    else return;
    event.preventDefault();
  });

  function inspectExhibit(id) {
    const view = displays.inspection(id);
    if (!view) return;
    if (state.mode !== 'inspect') returnMode = state.mode;
    inspected?.group.removeFromParent();
    inspected = view;
    const sphere = view.bounds.getBoundingSphere(new THREE.Sphere());
    inspected.target = sphere.center;
    // Frame the actual equipment, even when it shares a wide counter.
    inspected.radius = Math.max(sphere.radius, .24);
    for (const mesh of view.group.children) {
      mesh.castShadow = mesh.receiveShadow = true;
    }
    inspectionScene.add(view.group);
    renderer.shadowMap.needsUpdate = true;
    Object.assign(inspectOrbit, { azimuth: view.azimuth, polar: 1.21, zoom: 1 });
    changeView('inspect');
  }

  exhibitTour.connect(inspectExhibit, () => changeView(returnMode), view => {
    if (Object.hasOwn(stations, view)) changeView('indoor', view);
    else changeView(view);
    resetView();
  });
  layoutUI.button.addEventListener('click', enterPlacementMode);
  layoutUI.item.addEventListener('change', () => selectFurniture(layoutUI.item.value));
  layoutUI.angle.addEventListener('change', () => setFurnitureAngle(layoutUI.angle.valueAsNumber));
  layoutUI.angle.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') layoutUI.angle.blur();
  });
  layoutUI.left.addEventListener('click', () => setFurnitureAngle(placement.getAngle(selection) + 90));
  layoutUI.right.addEventListener('click', () => setFurnitureAngle(placement.getAngle(selection) - 90));
  layoutUI.save.addEventListener('click', savePublishedPlacement);
  layoutUI.preview.addEventListener('click', () => {
    if (state.mode === 'layout') changeView('orbit');
    else enterPlacementMode();
  });
  layoutUI.restoreDraft.addEventListener('click', restoreBrowserDraft);
  layoutUI.exit.addEventListener('click', exitEditor);
  layoutUI.open.addEventListener('click', () => layoutUI.file.click());
  layoutUI.file.addEventListener('change', loadPlacement);
  layoutUI.reset.addEventListener('click', () => {
    loadRequest++;
    placement.restoreOriginal();
    syncSelection();
    if (!shared.conflicted) showLayoutNotice(copy.restored);
    furnitureChanged({ draft: true });
  });
  editorUI.form.addEventListener('submit', signInEditor);
  editorUI.cancel.addEventListener('click', () => editorUI.dialog.close());
  editorUI.dialog.addEventListener('close', () => {
    shared.loginRequest++;
    editorUI.password.value = '';
    editorUI.submit.disabled = false;
  });
  editorUI.logout.addEventListener('click', signOutEditor);
  publishedLoad = loadPublishedPlacement();
  document.getElementById('reset-view').addEventListener('click', resetView);
  viewPicker.addEventListener('toggle', () => { if (viewPicker.open) stopWalking(); });
  document.getElementById('open-works').addEventListener('click', stopWalking);
  document.getElementById('expand-view').addEventListener('click', stopWalking);
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    stopWalking();
    showStatus(copy.contextLost);
    exhibitTour.offline(true);
  });
  canvas.addEventListener('webglcontextrestored', () => {
    try {
      studio.restore();
      exhibitTour.offline(false);
      syncControls();
      scheduleDraw();
    } catch (error) {
      unavailable(error);
    }
  });
  new ResizeObserver(() => {
    if (width !== stage.clientWidth || height !== stage.clientHeight) scheduleDraw();
  }).observe(stage);
  syncControls();
  draw();
}

function unavailable(error) {
  console.error(error);
  showStatus(copy.noWebGL);
  exhibitTour.offline(true, true);
}

try {
  startViewer();
} catch (error) {
  unavailable(error);
}

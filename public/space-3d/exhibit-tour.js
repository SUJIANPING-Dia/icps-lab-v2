import * as THREE from './vendor/three.module.min.js';

const el = id => document.getElementById(id);
const number = value => String(value).padStart(2, '0');

export function createExhibitTour(stage) {
  const frame = el('tour-frame');
  const canvas = el('room-canvas');
  const picker = el('view-picker');
  const expand = el('expand-view');
  const expandLabel = expand.getAttribute('aria-label');
  const works = el('works');
  const poster = el('poster');
  const detail = el('work-detail');
  const exit = el('equipment-exit');
  const entries = [...works.querySelectorAll('[data-work]')];
  const markers = [...stage.querySelectorAll('[data-exhibit-open]')];
  const walkingTools = [el('walk-pad'), el('view-hint')];
  const toggle = el('toggle-markers');
  toggle.addEventListener('change', () => {
    el('exhibit-markers').hidden = !toggle.checked;
    picker.open = false;
    canvas.focus({ preventScroll: true });
  });
  const point = new THREE.Vector3();
  const views = [...picker.querySelectorAll('[data-view]')];
  let inspect, back, index = 0, previousFocus;
  let isolated = [];

  function expandRoom(expanded) {
    // A CSS viewport also works in mobile browsers without the Fullscreen API.
    frame.classList.toggle('expanded', expanded);
    expand.setAttribute('aria-pressed', String(expanded));
    expand.setAttribute('aria-label', expanded ? expand.dataset.close : expandLabel);
    if (expanded) {
      let node = frame;
      while (node.parentElement) {
        for (const sibling of node.parentElement.children) {
          if (sibling === node || sibling.inert || !(sibling instanceof HTMLElement)) continue;
          sibling.inert = true;
          isolated.push(sibling);
        }
        node = node.parentElement;
      }
    } else {
      for (const node of isolated) node.inert = false;
      isolated = [];
    }
    expand.focus({ preventScroll: true });
  }

  function open(id, source) {
    index = entries.findIndex(entry => entry.dataset.work === id);
    if (index < 0) return;
    if (detail.hidden) previousFocus = source;
    if (works.open) works.close();
    picker.open = false;
    const data = entries[index].dataset;
    el('work-title').textContent = data.title;
    el('work-code').textContent = number(id) + '  /  ' + data.code;
    el('work-description').textContent = data.description;
    el('work-figure').src = data.figure;
    el('work-figure').alt = data.caption;
    el('work-caption').textContent = data.caption;
    el('work-count').textContent = number(index + 1) + ' / ' + number(entries.length);
    poster.querySelector('a').href = data.poster;
    detail.querySelector('.detail-body').scrollTop = 0;
    if (inspect) {
      inspect(id);
    } else {
      // The catalogue remains available when WebGL is unavailable.
      detail.hidden = false;
      frame.classList.add('catalogue-only');
      el('equipment-exit').hidden = false;
      el('tour-hud').hidden = false;
    }
    if (!detail.contains(document.activeElement)) exit.focus({ preventScroll: true });
    const rect = frame.getBoundingClientRect();
    if (!frame.classList.contains('expanded') && (rect.top < 0 || rect.bottom > innerHeight)) {
      frame.scrollIntoView({ block: rect.height > innerHeight ? 'start' : 'center' });
    }
  }

  function returnToRoom() {
    if (back) back();
    else {
      detail.hidden = true;
      frame.classList.remove('catalogue-only');
      el('tour-hud').hidden = !frame.classList.contains('expanded');
    }
    requestAnimationFrame(() => {
      if (!frame.classList.contains('expanded') && frame.getBoundingClientRect().top < 0) {
        frame.scrollIntoView({ block: 'center' });
      }
      const target = previousFocus?.getClientRects().length ? previousFocus : canvas;
      target.focus({ preventScroll: true });
    });
  }

  function sync(mode, station) {
    frame.dataset.mode = mode;
    const selected = mode === 'indoor' ? station : mode;
    picker.hidden = mode === 'inspect' || mode === 'layout';
    picker.open = false;
    for (const button of views) {
      const active = button.dataset.view === selected;
      button.setAttribute('aria-pressed', String(active));
      if (active) el('view-label').textContent = button.textContent;
    }
    detail.hidden = mode !== 'inspect';
    frame.classList.toggle('catalogue-only', !detail.hidden && frame.classList.contains('unavailable'));
    exit.hidden = detail.hidden;
    el('open-works').hidden = !detail.hidden || mode === 'layout';
    if (!detail.hidden || mode === 'layout') hide();
    if (frame.classList.contains('unavailable')) {
      picker.hidden = true;
      el('tour-hud').hidden = detail.hidden && !frame.classList.contains('expanded');
    }
  }

  function hide() {
    for (const marker of markers) marker.hidden = true;
  }

  function update(camera, width, height, displays, mode) {
    const used = [];
    const plan = mode === 'top';
    const candidates = [];
    // Only suppress markers under the controls themselves. The floor between
    // the pad and catalogue stays usable even when the phone is in landscape.
    const zones = mode === 'indoor' ? walkingTools.map(tool => tool.getBoundingClientRect()) : [];
    const origin = zones.length ? stage.getBoundingClientRect() : null;
    for (const marker of markers) {
      const anchor = displays.markerAnchor(marker.dataset.exhibitOpen, plan);
      if (!anchor) continue;
      anchor.getWorldPosition(point).project(camera);
      const x = (1 + point.x) * width / 2;
      const y = (1 - point.y) * height / 2;
      const edge = width < 760 ? 65 : 82;
      const covered = ((x < 186 || x > width - 134) && y < edge) ||
        (y > height - edge && (x < 245 || x > width - 185)) ||
        zones.some(r => x + origin.left > r.left - 22 && x + origin.left < r.right + 22 &&
          y + origin.top > r.top - 22 && y + origin.top < r.bottom + 22);
      marker.hidden = Math.abs(point.z) > 1 || x < 22 || y < 22 || x > width - 22 || y > height - 22 || covered;
      if (!marker.hidden) candidates.push({ marker, x, y, depth: point.z });
    }
    // Keep the closest button when two stops line up from an indoor viewpoint.
    // The plan and catalogue provide direct access to all eight.
    for (const spot of candidates.sort((a, b) => a.depth - b.depth)) {
      const { marker, x, y } = spot;
      const separation = plan ? Math.min(34, height * .075) : mode === 'indoor' ? 66 : 40;
      if (used.some(p => Math.hypot(p.x - x, p.y - y) < separation)) {
        marker.hidden = true;
        continue;
      }
      marker.style.left = x + 'px';
      marker.style.top = y + 'px';
      used.push(spot);
    }
  }

  for (const marker of markers) marker.addEventListener('click', () => open(marker.dataset.exhibitOpen, marker));
  for (const entry of entries) entry.addEventListener('click', () => open(entry.dataset.work, el('open-works')));
  for (const button of [el('open-works'), el('work-index')]) {
    button.addEventListener('click', () => { picker.open = false; works.showModal(); });
  }
  for (const dialog of [works, poster]) {
    dialog.addEventListener('click', event => {
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
  }
  el('open-poster').addEventListener('click', () => {
    poster.querySelector('img').src = entries[index].dataset.poster;
    poster.showModal();
    poster.scrollTop = 0;
  });
  for (const [button, delta] of [['work-prev', -1], ['work-next', 1]]) {
    el(button).addEventListener('click', () => open(entries[(index + delta + entries.length) % entries.length].dataset.work));
  }
  expand.addEventListener('click', () => expandRoom(!frame.classList.contains('expanded')));
  exit.addEventListener('click', returnToRoom);
  document.addEventListener('pointerdown', event => {
    if (!picker.contains(event.target)) picker.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return;
    if (picker.open) {
      picker.open = false;
      picker.querySelector('summary').focus();
    } else if (!detail.hidden) returnToRoom();
    else if (frame.classList.contains('expanded')) expandRoom(false);
  });

  return {
    open, update, hide, sync,
    connect(onInspect, onReturn, onView) {
      inspect = onInspect;
      back = onReturn;
      for (const button of views) button.addEventListener('click', () => {
        onView(button.dataset.view);
        canvas.focus({ preventScroll: true });
      });
    },
    offline(disabled, permanent = false) {
      if (permanent) inspect = back = null;
      frame.classList.toggle('unavailable', disabled);
      frame.classList.toggle('catalogue-only', disabled && !detail.hidden);
      if (disabled) picker.hidden = true;
      el('view-hint').hidden = disabled;
      el('layout-mode').hidden = disabled;
      el('tour-hud').hidden = disabled && detail.hidden && !frame.classList.contains('expanded');
    },
  };
}

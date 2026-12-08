import { Vector3 } from './vendor/three.module.min.js';

export function createExhibitTour(stage, controls) {
  const dialog = document.getElementById('exhibit-dialog');
  if (!dialog) return null;

  const markers = Array.from(stage.querySelectorAll('[data-exhibit-x]'), (button) => {
    const { exhibitX, exhibitY, exhibitZ } = button.dataset;
    const position = new Vector3(Number(exhibitX), Number(exhibitY), Number(exhibitZ));
    return { button, position };
  });
  const choices = [...document.querySelectorAll('[data-exhibit-title]')];
  choices.sort((a, b) => Number(a.dataset.exhibitOpen) - Number(b.dataset.exhibitOpen));
  const exhibitsById = new Map(choices.map((button) => [button.dataset.exhibitOpen, button]));
  const zone = document.getElementById('exhibit-dialog-zone');
  const title = document.getElementById('exhibit-dialog-title');
  const description = document.getElementById('exhibit-dialog-description');
  const code = document.getElementById('exhibit-dialog-code');
  const poster = document.getElementById('exhibit-dialog-poster');
  const image = document.getElementById('exhibit-poster-image');
  const fullPoster = document.getElementById('exhibit-full-poster');
  const figure = document.getElementById('exhibit-project-figure');
  const figureImage = document.getElementById('exhibit-figure-image');
  const caption = document.getElementById('exhibit-figure-caption');
  const progress = document.getElementById('exhibit-progress');
  const previous = document.getElementById('exhibit-previous');
  const next = document.getElementById('exhibit-next');
  const inspect = document.getElementById('inspect-equipment');
  const projected = new Vector3();
  let opener, inspectHandler, index = 0;

  function showDetails(exhibit) {
    index = choices.indexOf(exhibit);
    const { exhibitOpen: id, exhibitCode, exhibitPoster, exhibitTitle } = exhibit.dataset;
    zone.textContent = `${id.padStart(2, '0')} · ${exhibit.dataset.exhibitZone}`;
    code.textContent = exhibitCode;
    title.textContent = exhibitTitle;
    description.textContent = exhibit.dataset.exhibitDescription;
    figure.hidden = !exhibit.dataset.exhibitFigure;
    if (!figure.hidden) {
      figureImage.src = exhibit.dataset.exhibitFigure;
      caption.textContent = exhibit.dataset.figureCaption;
    } else {
      figureImage.removeAttribute('src');
      caption.textContent = '';
    }
    poster.hidden = fullPoster.hidden = !exhibitPoster;
    if (exhibitPoster) {
      image.alt = `${exhibitCode} · ${image.dataset.caption}`;
      image.src = fullPoster.href = exhibitPoster;
    } else {
      image.removeAttribute('src');
      fullPoster.removeAttribute('href');
    }
    progress.textContent = `${index + 1} / ${choices.length}`;
    progress.setAttribute('aria-label', `${progress.textContent} · ${exhibitCode}`);
    dialog.scrollTop = 0;
  }

  function open(id, trigger = exhibitsById.get(id)) {
    const exhibit = exhibitsById.get(id);
    if (!exhibit || dialog.open) return;
    opener = trigger;
    showDetails(exhibit);
    dialog.showModal();
  }

  function step(delta) {
    showDetails(choices[(index + delta + choices.length) % choices.length]);
  }
  previous.disabled = next.disabled = choices.length < 2;
  previous.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  inspect.addEventListener('click', () => {
    if (!inspectHandler) return;
    const id = choices[index].dataset.exhibitOpen;
    opener = null;
    dialog.close();
    inspectHandler(id);
  });
  for (const target of document.querySelectorAll('[data-exhibit-open]')) {
    target.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      open(target.dataset.exhibitOpen, target);
    });
  }
  dialog.addEventListener('close', () => {
    if (!opener) return;
    const target = opener.hidden || opener.disabled ? exhibitsById.get(opener.dataset.exhibitOpen) : opener;
    target?.focus({ preventScroll: true });
  });

  function hide() {
    for (const { button } of markers) button.hidden = true;
  }

  function update(camera, width, height, displays, mode) {
    const bounds = stage.getBoundingClientRect();
    const reserved = controls.filter((control) => !control.hidden).map((control) => control.getBoundingClientRect());
    const radius = 22;
    const visible = [];

    for (const { button, position } of markers) {
      const anchor = displays.markerAnchor(button.dataset.exhibitOpen, mode === 'top');
      if (anchor) anchor.getWorldPosition(projected);
      else projected.copy(position);
      projected.project(camera);
      const x = (projected.x + 1) * width / 2;
      const y = (1 - projected.y) * height / 2;
      const withinFrame = projected.z >= -1 && projected.z <= 1
        && x >= radius && x <= width - radius && y >= radius && y <= height - radius;
      const offsets = mode !== 'indoor'
        ? [[0, 0], [-40, 0], [40, 0], [0, -40], [0, 40], [-34, -28], [34, 28], [-34, 28], [34, -28]]
        : [[0, 0]];
      const found = withinFrame && offsets.find(([dx, dy]) => {
        const px = x + dx, py = y + dy;
        if (px < radius || px > width - radius || py < radius || py > height - radius) return false;
        const left = bounds.left + px, top = bounds.top + py;
        return !reserved.some((control) => left + radius > control.left && left - radius < control.right
          && top + radius > control.top && top - radius < control.bottom)
          && !visible.some(([a, b]) => Math.hypot(px - a, py - b) < 2 * radius);
      });
      button.hidden = !found;
      if (button.hidden) continue;
      const [dx, dy] = found;
      button.toggleAttribute('data-shifted', Boolean(dx || dy));
      if (dx || dy) {
        button.style.setProperty('--leader-length', `${Math.hypot(dx, dy)}px`);
        button.style.setProperty('--leader-angle', `${Math.atan2(-dy, -dx)}rad`);
      }
      button.style.left = `${(x + dx).toFixed(1)}px`;
      button.style.top = `${(y + dy).toFixed(1)}px`;
      visible.push([x + dx, y + dy]);
    }
  }

  return { hide, update, open, onInspect(fn) { inspectHandler = fn; inspect.hidden = !fn; } };
}

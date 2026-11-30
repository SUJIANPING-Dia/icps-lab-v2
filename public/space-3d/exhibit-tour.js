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
  const exhibitsById = new Map(choices.map((button) => [button.dataset.exhibitOpen, button]));
  const zone = document.getElementById('exhibit-dialog-zone');
  const title = document.getElementById('exhibit-dialog-title');
  const description = document.getElementById('exhibit-dialog-description');
  const projected = new Vector3();
  let opener;

  function openExhibit(event) {
    const trigger = event.currentTarget;
    const id = trigger.dataset.exhibitOpen;
    const exhibit = exhibitsById.get(id);
    if (!exhibit || dialog.open) return;

    opener = trigger;
    zone.textContent = `${id.padStart(2, '0')} · ${exhibit.dataset.exhibitZone}`;
    title.textContent = exhibit.dataset.exhibitTitle;
    description.textContent = exhibit.dataset.exhibitDescription;
    dialog.showModal();
  }

  for (const target of [...choices, ...markers.map(({ button }) => button)]) {
    target.addEventListener('click', openExhibit);
  }
  dialog.addEventListener('close', () => {
    if (!opener) return;
    const target = opener.hidden || opener.disabled ? exhibitsById.get(opener.dataset.exhibitOpen) : opener;
    target?.focus({ preventScroll: true });
  });

  function hide() {
    for (const { button } of markers) button.hidden = true;
  }

  function update(camera, width, height) {
    const bounds = stage.getBoundingClientRect();
    const reserved = controls.filter((control) => !control.hidden).map((control) => control.getBoundingClientRect());
    const radius = 22;
    const visible = [];

    for (const { button, position } of markers) {
      projected.copy(position).project(camera);
      const x = (projected.x + 1) * width / 2;
      const y = (1 - projected.y) * height / 2;
      const withinFrame = projected.z >= -1 && projected.z <= 1
        && x >= radius && x <= width - radius && y >= radius && y <= height - radius;
      const viewportX = bounds.left + x;
      const viewportY = bounds.top + y;
      const overlapsControl = reserved.some((control) => viewportX + radius > control.left
        && viewportX - radius < control.right && viewportY + radius > control.top && viewportY - radius < control.bottom);
      const overlapsMarker = visible.some((point) => Math.hypot(x - point.x, y - point.y) < 2 * radius);

      button.hidden = !withinFrame || overlapsControl || overlapsMarker;
      if (button.hidden) continue;

      button.style.left = `${x.toFixed(1)}px`;
      button.style.top = `${y.toFixed(1)}px`;
      visible.push({ x, y });
    }
  }

  return { hide, update };
}

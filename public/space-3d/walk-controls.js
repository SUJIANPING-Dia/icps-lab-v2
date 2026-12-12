const directions = {
  forward: [1, 0], backward: [-1, 0], left: [0, -1], right: [0, 1],
};
const keys = { KeyW: 'forward', KeyS: 'backward', KeyA: 'left', KeyD: 'right' };
const pace = 1.45 / 1000; // metres per millisecond
const stride = .42;

// The viewer owns camera orientation and collision checks. Send it only the
// distance travelled since the last frame, relative to the current view.
export function bindWalkControls({ pad, canvas, active, start, move, finish }) {
  const doc = pad.ownerDocument;
  const win = doc.defaultView;
  const reduced = win.matchMedia('(prefers-reduced-motion: reduce)');
  const buttons = new Map();
  let walk;

  function stop() {
    if (!walk) return;
    win.cancelAnimationFrame(walk.frame);
    walk.button.classList.remove('is-active');
    walk = null;
    finish();
  }

  function tick(now) {
    if (!active() || doc.hidden) return stop();
    // Cap large gaps, e.g. when the GPU stalls while compiling a shader.
    walk.elapsed += Math.max(0, Math.min(120, now - walk.last));
    walk.last = now;
    let distance = walk.elapsed * pace;
    if (reduced.matches) distance = Math.max(stride, distance);
    if (walk.source === null) distance = Math.min(stride, distance);
    const delta = distance - walk.distance;
    if (delta > 0 && !move(walk.forward * delta, walk.right * delta)) return stop();
    walk.distance = distance;
    if (walk.source === null && distance >= stride) return stop();
    walk.frame = win.requestAnimationFrame(tick);
  }

  function begin(button, source) {
    stop();
    start();
    const [forward, right] = directions[button.dataset.walk];
    const now = win.performance.now();
    walk = { button, source, forward, right, began: now, last: now, elapsed: 0, distance: 0 };
    button.classList.add('is-active');
    walk.frame = win.requestAnimationFrame(tick);
  }

  function release(source) {
    if (!walk || walk.source !== source) return;
    // A tap completes exactly one step. A hold stops at the release position.
    if (win.performance.now() - walk.began >= stride / pace || walk.distance >= stride) stop();
    else walk.source = null;
  }

  for (const button of pad.querySelectorAll('button[data-walk]')) {
    buttons.set(button.dataset.walk, button);
    button.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0 || !active()) return;
      button.setPointerCapture(event.pointerId);
      begin(button, event.pointerId);
    });
    button.addEventListener('pointerup', event => release(event.pointerId));
    for (const type of ['pointercancel', 'lostpointercapture']) {
      button.addEventListener(type, event => {
        if (walk?.source === event.pointerId) stop();
      });
    }
    // Assistive technology can activate a button without a pointer or key.
    button.addEventListener('click', event => {
      if (event.detail === 0 && active()) begin(button, null);
    });
  }
  pad.addEventListener('contextmenu', event => event.preventDefault());

  for (const area of [pad, canvas]) {
    area.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing || !active()) return;
      const actionKey = event.key === 'Enter' || event.key === ' ';
      const button = area === pad && actionKey ? event.target : buttons.get(keys[event.code]);
      if (!button?.dataset.walk) return;
      event.preventDefault();
      if (!event.repeat) begin(button, event.code);
    });
    area.addEventListener('focusout', () => {
      if (typeof walk?.source === 'string') stop();
    });
  }
  win.addEventListener('keyup', event => release(event.code));
  win.addEventListener('blur', stop);
  doc.addEventListener('visibilitychange', () => { if (doc.hidden) stop(); });
  return stop;
}

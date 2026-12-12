import assert from 'node:assert/strict';
import test from 'node:test';
import { bindWalkControls } from '../public/space-3d/walk-controls.js';

const emit = (target, type, fields) => target.dispatchEvent(Object.assign(new Event(type, { cancelable: true }), fields));
const pointer = { pointerId: 5, isPrimary: true, button: 0 };

function setup(reduced = false) {
  let now = 0, frame;
  const win = Object.assign(new EventTarget(), {
    performance: { now: () => now },
    matchMedia: () => ({ matches: reduced }),
    requestAnimationFrame(callback) { frame = callback; return 1; },
    cancelAnimationFrame() { frame = undefined; },
  });
  const doc = Object.assign(new EventTarget(), { defaultView: win });
  const buttons = ['forward', 'backward', 'left', 'right'].map(walk => Object.assign(new EventTarget(), {
    dataset: { walk }, classList: { add() {}, remove() {} }, setPointerCapture() {},
  }));
  const canvas = new EventTarget();
  const pad = Object.assign(new EventTarget(), { ownerDocument: doc, querySelectorAll: () => buttons });
  const state = { forward: 0, right: 0, starts: 0, stops: 0, active: true, blocked: false };
  const stop = bindWalkControls({
    pad, canvas, active: () => state.active,
    start() { state.starts++; },
    finish() { state.stops++; },
    move(forward, right) {
      if (state.blocked) return false;
      state.forward += forward;
      state.right += right;
      return true;
    },
  });
  function advance(ms, interval = 16) {
    const end = now + ms;
    while (now < end) {
      now = Math.min(now + interval, end);
      const callback = frame;
      frame = undefined;
      callback?.(now);
    }
  }
  return { win, doc, pad, canvas, buttons, state, stop, advance };
}

test('a tap completes one step even after automatic capture loss and click', () => {
  for (const [index, vector] of [[.42, 0], [-.42, 0], [0, -.42], [0, .42]].entries()) {
    const { buttons, state, advance } = setup();
    const button = buttons[index];
    emit(button, 'pointerdown', pointer);
    advance(60);
    emit(button, 'pointerup', pointer);
    emit(button, 'lostpointercapture', pointer);
    emit(button, 'click', { detail: 1 });
    advance(500);
    assert.deepEqual([state.forward, state.right], vector);
    assert.deepEqual([state.starts, state.stops], [1, 1]);
  }
});

test('holding a button has the same pace across frame rates and ends immediately on release', () => {
  for (const interval of [8, 50, 100]) {
    const { buttons: [forward], state, advance } = setup();
    emit(forward, 'pointerdown', pointer);
    advance(1000, interval);
    emit(forward, 'pointerup', pointer);
    advance(1000);
    assert.equal(state.forward, 1.45);
    assert.equal(state.stops, 1);
  }
});

test('cancellation, mode changes, collisions, capture loss and losing visibility all stop a walk', () => {
  for (const cancel of [
    ({ stop }) => stop(),
    ({ win }) => emit(win, 'blur'),
    ({ doc }) => { doc.hidden = true; emit(doc, 'visibilitychange'); },
    ({ buttons }) => emit(buttons[0], 'lostpointercapture', pointer),
    ({ buttons }) => emit(buttons[0], 'pointercancel', pointer),
    ({ state }) => { state.active = false; },
    ({ state }) => { state.blocked = true; },
  ]) {
    const context = setup();
    const { buttons, state, advance } = context;
    emit(buttons[0], 'pointerdown', pointer);
    advance(100);
    const distance = state.forward;
    cancel(context);
    advance(1000);
    assert.equal(state.forward, distance);
    assert.equal(state.stops, 1);
  }
});

test('WASD honours focus, skips repeats and preserves existing keyboard controls', () => {
  const { canvas, win, state, advance } = setup();
  assert.ok(emit(canvas, 'keydown', { code: 'ArrowUp' }));
  assert.ok(emit(canvas, 'keydown', { code: 'KeyA', ctrlKey: true }));
  assert.equal(emit(canvas, 'keydown', { code: 'KeyD' }), false);
  advance(500);
  emit(canvas, 'keydown', { code: 'KeyD', repeat: true });
  emit(win, 'keyup', { code: 'KeyD' });
  advance(500);
  assert.equal(state.right, .725);
  assert.equal(state.starts, 1);
  emit(canvas, 'keydown', { code: 'KeyS' });
  emit(canvas, 'focusout');
  advance(500);
  assert.equal(state.forward, 0);
});

test('assistive activation with reduced motion moves once and is suppressed outside the room', () => {
  const { buttons, state, advance } = setup(true);
  emit(buttons[0], 'click', { detail: 0 });
  advance(16);
  assert.equal(state.forward, .42);
  state.active = false;
  emit(buttons[0], 'click', { detail: 0 });
  advance(1000);
  assert.equal(state.starts, 1);
});

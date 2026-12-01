'use strict';

const {
  DesktopCompanionEngine,
  DEFAULT_TAIL_KEY_IDS,
  ORANGE_TABBY_CONFIG,
  catAudio
} = window.TopShelfCompanion;

const api = window.bucket;
const canvas = document.getElementById('petCanvas');
const engine = new DesktopCompanionEngine(canvas, { embedded: false });

let clickThrough = true;
let pointer = null;
let pendingTap = null;
let dragging = false;
let directKeyTimer = null;
let suppressDeskMouse = false;

engine.setCatAppearance('orange-tabby', ORANGE_TABBY_CONFIG);
engine.setKeyboardConfig('65', 'cat', false);
engine.setTailKeyConfig('smart', DEFAULT_TAIL_KEY_IDS);
engine.setTrackpad(false);
engine.onTrackpad([]);
engine.setEyeGazeMode('screen');
engine.setRenderScale(1);
engine.setNameTag({ enabled: false });
engine.showKeyBubbles = true;
engine.start();
catAudio.setTypingSoundEnabled(true);

function setClickThrough(ignore) {
  if (clickThrough === ignore) return;
  clickThrough = ignore;
  api.setPetClickThrough(ignore);
}

function insideRect(rect, x, y) {
  return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
}

function hitTest(x, y) {
  const catZone = engine.hitTestCatZoneAtClientPoint(x, y);
  const key = engine.hitTestKeyAtClientPoint(x, y);
  const keyboard = insideRect(engine.getKeyboardClientBounds(), x, y);
  return { catZone, key, keyboard };
}

function updatePointer(event) {
  const rect = canvas.getBoundingClientRect();
  const x = event.clientX;
  const y = event.clientY;
  pointer = { x, y };
  const hit = hitTest(x, y);
  engine.onWindowCursor(
    (x - rect.left) / Math.max(1, rect.width),
    (y - rect.top) / Math.max(1, rect.height),
    Boolean(hit.catZone)
  );

  if (!dragging) {
    const interactive = Boolean(hit.catZone || hit.key || hit.keyboard);
    setClickThrough(!interactive);
    canvas.style.cursor = hit.catZone ? 'grab' : hit.key ? 'pointer' : 'default';
  }
  return hit;
}

function suppressNextDeskMouse() {
  suppressDeskMouse = true;
  window.setTimeout(() => {
    suppressDeskMouse = false;
  }, 120);
}

function pressDirectKey(key) {
  if (!key || !key.vkCodes || !key.vkCodes.length) return;
  const vk = key.vkCodes[0];
  if (directKeyTimer) window.clearTimeout(directKeyTimer);
  catAudio.playKeyDown(vk, 0);
  engine.onKeyDown(vk, false, true);
  directKeyTimer = window.setTimeout(() => {
    directKeyTimer = null;
    catAudio.playKeyUp(vk, 0);
    engine.onKeyUp(vk);
  }, 170);
}

function beginDrag() {
  if (dragging || !pendingTap) return;
  dragging = true;
  pendingTap = null;
  canvas.style.cursor = 'grabbing';
  setClickThrough(false);
  engine.setDragging(true, 0);
  api.startPetDrag();
}

function finishDrag() {
  if (!dragging) return;
  dragging = false;
  engine.setDragging(false);
  api.endPetDrag();
  canvas.style.cursor = pointer
    ? (engine.hitTestCatZoneAtClientPoint(pointer.x, pointer.y) ? 'grab' : 'default')
    : 'default';
}

function finishPendingTap(event) {
  if (!pendingTap || dragging) return;
  const distance = Math.hypot(
    event.clientX - pendingTap.x,
    event.clientY - pendingTap.y
  );
  const elapsed = performance.now() - pendingTap.at;
  const point = pendingTap;
  pendingTap = null;
  if (distance < 6 && elapsed <= 320) {
    engine.onCatTapAtClientPoint(point.x, point.y);
  }
}

canvas.addEventListener('mousemove', (event) => {
  updatePointer(event);
  if (!pendingTap || dragging) return;
  if (
    Math.hypot(event.clientX - pendingTap.x, event.clientY - pendingTap.y) >= 6
  ) {
    beginDrag();
  }
});

canvas.addEventListener('mouseleave', () => {
  pointer = null;
  if (!dragging) {
    setClickThrough(true);
    canvas.style.cursor = 'default';
  }
});

canvas.addEventListener('mousedown', (event) => {
  if (event.button !== 0 || dragging) return;
  event.preventDefault();
  const hit = updatePointer(event);
  if (hit.key) {
    suppressNextDeskMouse();
    pressDirectKey(hit.key);
    return;
  }
  if (!hit.catZone) return;
  suppressNextDeskMouse();
  pendingTap = {
    x: event.clientX,
    y: event.clientY,
    at: performance.now()
  };
});

window.addEventListener('mouseup', (event) => {
  if (event.button !== 0) return;
  if (dragging) {
    finishDrag();
    return;
  }
  finishPendingTap(event);
});

window.addEventListener('contextmenu', (event) => {
  event.preventDefault();
});

window.addEventListener('resize', () => engine.resize());
window.addEventListener('beforeunload', () => engine.stop());

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') engine.stop();
  else engine.start();
});

if (api) {
  api.onPetInput((event) => {
    if (event.type === 'keyDown') {
      if (!event.repeat) catAudio.playKeyDown(event.vk, 0);
      engine.onKeyDown(event.vk, event.repeat);
      return;
    }
    if (event.type === 'keyUp') {
      catAudio.playKeyUp(event.vk, 0);
      engine.onKeyUp(event.vk);
      return;
    }
    if (event.type === 'mouseMove') {
      engine.onGlobalMouseMove(event.nx, event.ny);
      return;
    }
    if (event.type === 'mouseDown') {
      if (event.button === 'left' && suppressDeskMouse) return;
      catAudio.playMouseDown(event.button);
      engine.onMouseDown(event.button);
      return;
    }
    if (event.type === 'mouseUp') {
      if (event.button === 'left' && suppressDeskMouse) {
        suppressDeskMouse = false;
        if (dragging) finishDrag();
        return;
      }
      catAudio.playMouseUp(event.button);
      engine.onMouseUp(event.button);
      if (dragging) finishDrag();
      return;
    }
    if (event.type === 'mouseWheel') {
      engine.onMouseWheel(event.delta);
    }
  });

  api.onPetDragVelocity((vx, vy) => engine.updateDragVelocity(vx, vy));
  api.onPetDragState((active) => {
    if (active === dragging) return;
    dragging = active;
    engine.setDragging(active);
    if (!active) api.endPetDrag();
  });
  api.onPetCall(() => engine.callCatByName());
}

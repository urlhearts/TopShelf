'use strict';

const { screen } = require('electron');
const { uIOhook, UiohookKey } = require('uiohook-napi');

const MOUSE_MOVE_INTERVAL_MS = 40;
const SCAN_TO_VK = new Map();

function addKey(scanCode, vk) {
  if (Number.isFinite(scanCode)) SCAN_TO_VK.set(scanCode, vk);
}

for (let index = 0; index <= 9; index += 1) {
  addKey(UiohookKey[String(index)], 0x30 + index);
}
for (const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
  addKey(UiohookKey[letter], letter.charCodeAt(0));
}
for (let index = 1; index <= 12; index += 1) {
  addKey(UiohookKey[`F${index}`], 0x6f + index);
}
for (let index = 0; index <= 9; index += 1) {
  addKey(UiohookKey[`Numpad${index}`], 0x60 + index);
}

addKey(UiohookKey.Backspace, 0x08);
addKey(UiohookKey.Tab, 0x09);
addKey(UiohookKey.Enter, 0x0d);
addKey(UiohookKey.Escape, 0x1b);
addKey(UiohookKey.Space, 0x20);
addKey(UiohookKey.PageUp, 0x21);
addKey(UiohookKey.PageDown, 0x22);
addKey(UiohookKey.End, 0x23);
addKey(UiohookKey.Home, 0x24);
addKey(UiohookKey.ArrowLeft, 0x25);
addKey(UiohookKey.ArrowUp, 0x26);
addKey(UiohookKey.ArrowRight, 0x27);
addKey(UiohookKey.ArrowDown, 0x28);
addKey(UiohookKey.Insert, 0x2d);
addKey(UiohookKey.Delete, 0x2e);
addKey(UiohookKey.NumpadMultiply, 0x6a);
addKey(UiohookKey.NumpadAdd, 0x6b);
addKey(UiohookKey.NumpadSubtract, 0x6d);
addKey(UiohookKey.NumpadDecimal, 0x6e);
addKey(UiohookKey.NumpadDivide, 0x6f);
addKey(UiohookKey.NumpadEnter, 0x10d);
addKey(UiohookKey.Semicolon, 0xba);
addKey(UiohookKey.Equal, 0xbb);
addKey(UiohookKey.Comma, 0xbc);
addKey(UiohookKey.Minus, 0xbd);
addKey(UiohookKey.Period, 0xbe);
addKey(UiohookKey.Slash, 0xbf);
addKey(UiohookKey.Backquote, 0xc0);
addKey(UiohookKey.BracketLeft, 0xdb);
addKey(UiohookKey.Backslash, 0xdc);
addKey(UiohookKey.BracketRight, 0xdd);
addKey(UiohookKey.Quote, 0xde);
addKey(UiohookKey.Ctrl, 0xa2);
addKey(UiohookKey.CtrlRight, 0xa3);
addKey(UiohookKey.Alt, 0xa4);
addKey(UiohookKey.AltRight, 0xa5);
addKey(UiohookKey.Shift, 0xa0);
addKey(UiohookKey.ShiftRight, 0xa1);
addKey(UiohookKey.Meta, 0x5b);
addKey(UiohookKey.MetaRight, 0x5c);
addKey(UiohookKey.CapsLock, 0x14);
addKey(UiohookKey.NumLock, 0x90);
addKey(UiohookKey.ScrollLock, 0x91);
addKey(UiohookKey.PrintScreen, 0x2c);

function mouseButton(button) {
  if (button === 1) return 'left';
  if (button === 2) return 'right';
  if (button === 3) return 'middle';
  return null;
}

function normalizedCursor() {
  const point = screen.getCursorScreenPoint();
  const bounds = screen.getDisplayNearestPoint(point).bounds;
  return {
    screenX: point.x,
    screenY: point.y,
    nx: (point.x - bounds.x) / Math.max(1, bounds.width),
    ny: (point.y - bounds.y) / Math.max(1, bounds.height)
  };
}

function createInputHook(onEvent, isDragging = () => false) {
  let active = false;
  let handlersAttached = false;
  let lastMouseMoveAt = 0;
  const pressed = new Set();

  const emit = (event) => {
    if (!active) return;
    onEvent(event);
  };

  const onKeyDown = (event) => {
    const vk = SCAN_TO_VK.get(event.keycode);
    if (vk === undefined) return;
    const repeat = pressed.has(event.keycode);
    if (!repeat) pressed.add(event.keycode);
    emit({ type: 'keyDown', vk, repeat });
  };

  const onKeyUp = (event) => {
    const vk = SCAN_TO_VK.get(event.keycode);
    if (vk === undefined) return;
    pressed.delete(event.keycode);
    emit({ type: 'keyUp', vk });
  };

  const onMouseMove = () => {
    const now = performance.now();
    if (!isDragging() && now - lastMouseMoveAt < MOUSE_MOVE_INTERVAL_MS) return;
    lastMouseMoveAt = now;
    emit({ type: 'mouseMove', ...normalizedCursor() });
  };

  const onMouseDown = (event) => {
    const button = mouseButton(event.button);
    if (button) emit({ type: 'mouseDown', button });
  };

  const onMouseUp = (event) => {
    const button = mouseButton(event.button);
    if (button) emit({ type: 'mouseUp', button });
  };

  const onWheel = (event) => {
    const delta = Math.sign(event.rotation || event.amount || 0);
    if (delta) emit({ type: 'mouseWheel', delta });
  };

  const attach = () => {
    if (handlersAttached) return;
    uIOhook.on('keydown', onKeyDown);
    uIOhook.on('keyup', onKeyUp);
    uIOhook.on('mousemove', onMouseMove);
    uIOhook.on('mousedown', onMouseDown);
    uIOhook.on('mouseup', onMouseUp);
    uIOhook.on('wheel', onWheel);
    handlersAttached = true;
  };

  const detach = () => {
    if (!handlersAttached) return;
    uIOhook.off('keydown', onKeyDown);
    uIOhook.off('keyup', onKeyUp);
    uIOhook.off('mousemove', onMouseMove);
    uIOhook.off('mousedown', onMouseDown);
    uIOhook.off('mouseup', onMouseUp);
    uIOhook.off('wheel', onWheel);
    handlersAttached = false;
  };

  return {
    start() {
      if (active) return;
      attach();
      pressed.clear();
      try {
        uIOhook.start();
        active = true;
      } catch (error) {
        detach();
        console.error('[TopShelf] global input hook failed to start', error);
      }
    },
    stop() {
      if (!active) return;
      active = false;
      pressed.clear();
      detach();
      try {
        uIOhook.stop();
      } catch (_) {
        /* the native hook may already be stopping */
      }
    }
  };
}

module.exports = { createInputHook, scanCodeToVk: (code) => SCAN_TO_VK.get(code) };

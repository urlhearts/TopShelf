'use strict';

const {
  app,
  BrowserWindow,
  Menu,
  Tray,
  globalShortcut,
  ipcMain,
  screen,
  dialog,
  shell,
  nativeImage,
  Notification
} = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const { spawn } = require('node:child_process');
const { pathToFileURL } = require('node:url');
const { pinyin } = require('pinyin-pro');
const { Store } = require('./store');
const { rankFiles } = require('./library');
const { listNestedFiles } = require('./folder-source');
const { createInputHook } = require('./input-hook');

const HOTKEY = 'Control+Shift+Space';
const WINDOW = { width: 600, height: 680 };
const SHELF = {
  collapsedLength: 220,
  collapsedThickness: 14,
  bar: { width: 1280, height: 190 },
  popover: { width: 1280, height: 190 },
  manage: { width: 960, height: 610 },
  settings: { width: 1040, height: 640 }
};
const PET_WINDOW = { width: 420, height: 440 };
const ASSETS = path.join(__dirname, '..', '..', 'assets');
const DEV = process.argv.includes('--dev');

let panel = null;
let topShelf = null;
let pet = null;
let tray = null;
let store = null;
let dragging = false;
let menuOpen = false;
let dialogOpen = false;
let quitting = false;
let hotkeyOk = false;
let learningPaused = false;
let shelfMode = 'collapsed';
let shelfResizeTimer = null;
let shelfMoveTimer = null;
let shelfPositioning = false;
let fullscreenWatcher = null;
let fullscreenRefreshTimer = null;
let fullscreenActive = false;
let fullscreenCandidate = null;
let fullscreenSamples = 0;
let petMoveTimer = null;
let petInputHook = null;
let petDragging = false;
let petDragState = null;

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => showPanel());
  app.whenReady().then(init);
}

function init() {
  app.setAppUserModelId('com.bucket.app');
  if (process.platform === 'darwin' && app.dock) app.dock.hide();

  store = new Store(path.join(app.getPath('userData'), 'bucket.json'));
  createPanel();
  createTopShelf();
  createPet();
  startFullscreenWatcher();
  createTray();
  registerHotkey();
  applyLoginItem();
  screen.on('display-metrics-changed', () => {
    positionShelf(shelfMode);
    keepPetOnScreen();
  });
  screen.on('display-added', () => {
    positionShelf(shelfMode);
    keepPetOnScreen();
  });
  screen.on('display-removed', () => {
    positionShelf('collapsed');
    keepPetOnScreen();
  });
}

function createPanel() {
  panel = new BrowserWindow({
    width: WINDOW.width,
    height: WINDOW.height,
    show: false,
    frame: false,
    transparent: true,
    resizable: false,
    movable: false,
    minimizable: false,
    maximizable: false,
    fullscreenable: false,
    skipTaskbar: true,
    alwaysOnTop: true,
    hasShadow: false,
    backgroundColor: '#00000000',
    type: process.platform === 'darwin' ? 'panel' : undefined,
    webPreferences: {
      preload: path.join(__dirname, '..', 'preload', 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      backgroundThrottling: false,
      spellcheck: false
    }
  });

  panel.loadFile(path.join(__dirname, '..', 'renderer', 'index.html'));
  panel.setAlwaysOnTop(true, 'floating');
  if (process.platform === 'darwin') {
    panel.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  }

  panel.on('blur', () => {
    if (dragging || menuOpen || dialogOpen || !panel.isVisible()) return;
    if (DEV && panel.webContents.isDevToolsOpened()) return;
    hidePanel();
  });

  panel.on('close', (event) => {
    if (quitting) return;
    event.preventDefault();
    hidePanel();
  });

  panel.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  panel.webContents.on('will-navigate', (event) => event.preventDefault());

  panel.webContents.on('did-finish-load', () => {
    if (!hotkeyOk) panel.webContents.send('hotkey:failed');
  });

  if (DEV) {
    panel.webContents.openDevTools({ mode: 'detach' });
  }
}

function createTopShelf() {
  const dock = store.settings().shelfDock;
  const collapsed = collapsedShelfSize(dock.edge);
  topShelf = new BrowserWindow({
    width: collapsed.width,
    height: collapsed.height,
    show: false,
    frame: false,
    transparent: true,
    resizable: false,
    movable: true,
    minimizable: false,
    maximizable: false,
    fullscreenable: false,
    skipTaskbar: true,
    alwaysOnTop: true,
    hasShadow: false,
    backgroundColor: '#00000000',
    type: process.platform === 'darwin' ? 'panel' : undefined,
    webPreferences: {
      preload: path.join(__dirname, '..', 'preload', 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      backgroundThrottling: false,
      spellcheck: false
    }
  });

  topShelf.loadFile(path.join(__dirname, '..', 'renderer', 'top-shelf.html'));
  topShelf.setAlwaysOnTop(true, 'screen-saver');
  if (process.platform === 'darwin') {
    topShelf.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  }

  topShelf.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  topShelf.webContents.on('will-navigate', (event) => event.preventDefault());
  topShelf.webContents.on('did-finish-load', () => {
    positionShelf('collapsed');
    topShelf.showInactive();
    topShelf.webContents.send('shelf:mode', shelfMode);
    sendShelfDock();
  });

  topShelf.on('blur', () => {
    if (!['settings', 'manage'].includes(shelfMode) || dialogOpen) return;
    setTimeout(() => {
      if (
        topShelf &&
        !topShelf.isDestroyed() &&
        ['settings', 'manage'].includes(shelfMode) &&
        !dialogOpen &&
        !topShelf.isFocused()
      ) {
        setShelfMode('collapsed');
      }
    }, 180);
  });

  topShelf.on('move', () => {
    if (shelfPositioning || !['bar', 'popover'].includes(shelfMode)) return;
    clearTimeout(shelfMoveTimer);
    shelfMoveTimer = setTimeout(snapShelfToEdge, 260);
  });

  topShelf.on('close', (event) => {
    if (quitting) return;
    event.preventDefault();
    setShelfMode('collapsed');
  });

  topShelf.on('closed', () => {
    topShelf = null;
  });
}

function defaultPetBounds() {
  const settings = store.settings();
  const saved = settings.petBounds;
  const display = saved
    ? screen.getDisplayMatching({ ...saved, ...PET_WINDOW })
    : screen.getPrimaryDisplay();
  const area = display.workArea;
  return {
    x: saved
      ? clamp(saved.x, area.x, area.x + area.width - PET_WINDOW.width)
      : area.x + area.width - PET_WINDOW.width - 24,
    y: saved
      ? clamp(saved.y, area.y, area.y + area.height - PET_WINDOW.height)
      : area.y + area.height - PET_WINDOW.height - 20,
    width: PET_WINDOW.width,
    height: PET_WINDOW.height
  };
}

function petSettingsPayload(settings = store.settings()) {
  return {
    petEnabled: settings.petEnabled !== false
  };
}

function applyPetSettings() {
  if (!pet || pet.isDestroyed()) return;
  const settings = store.settings();
  pet.webContents.send('pet:settings', petSettingsPayload(settings));
  if (!settings.petEnabled || fullscreenActive) {
    stopPetDrag();
    if (petInputHook) petInputHook.stop();
    pet.hide();
    return;
  }
  pet.setIgnoreMouseEvents(true, { forward: true });
  pet.showInactive();
  if (petInputHook) petInputHook.start();
}

function updatePetSettings(patch) {
  const settings = store.updateSettings(patch);
  applyPetSettings();
  refreshTrayMenu();
  return petSettingsPayload(settings);
}

function showPetMenu() {
  if (!pet || pet.isDestroyed()) return;
  const menu = Menu.buildFromTemplate([
    {
      label: '摸摸小猫',
      click: () => pet.webContents.send('pet:call')
    },
    {
      label: '回到默认位置',
      click: () => {
        const bounds = defaultPetBounds();
        pet.setPosition(bounds.x, bounds.y, true);
        savePetBounds();
      }
    },
    { type: 'separator' },
    {
      label: '隐藏桌面小猫',
      click: () => updatePetSettings({ petEnabled: false })
    }
  ]);
  menu.popup({ window: pet });
}

function savePetBounds() {
  if (!pet || pet.isDestroyed()) return;
  const { x, y } = pet.getBounds();
  store.updateSettings({ petBounds: { x, y } });
}

function startPetDrag() {
  if (!pet || pet.isDestroyed() || petDragging) return;
  const cursor = screen.getCursorScreenPoint();
  petDragging = true;
  petDragState = {
    cursor,
    lastCursor: cursor,
    bounds: pet.getBounds(),
    lastAt: performance.now()
  };
  pet.setIgnoreMouseEvents(false);
  pet.webContents.send('pet:drag-state', true);
}

function movePetDrag(point) {
  if (!petDragging || !petDragState || !pet || pet.isDestroyed()) return;
  const state = petDragState;
  const x = Math.round(state.bounds.x + point.screenX - state.cursor.x);
  const y = Math.round(state.bounds.y + point.screenY - state.cursor.y);
  pet.setPosition(x, y, false);

  const now = performance.now();
  const dt = Math.max(8, now - state.lastAt);
  const vx = ((point.screenX - state.lastCursor.x) / dt) * 13;
  const vy = ((point.screenY - state.lastCursor.y) / dt) * 13;
  state.lastCursor = { x: point.screenX, y: point.screenY };
  state.lastAt = now;
  pet.webContents.send('pet:drag-velocity', vx, vy);
}

function stopPetDrag() {
  if (!petDragging) return;
  petDragging = false;
  petDragState = null;
  if (pet && !pet.isDestroyed()) {
    pet.setIgnoreMouseEvents(true, { forward: true });
    pet.webContents.send('pet:drag-state', false);
    savePetBounds();
  }
}

function handlePetInput(event) {
  if (!pet || pet.isDestroyed() || !pet.isVisible() || fullscreenActive) return;
  if (event.type === 'mouseMove') movePetDrag(event);
  if (event.type === 'mouseUp' && event.button === 'left') stopPetDrag();
  pet.webContents.send('pet:input', event);
}

function createPet() {
  const bounds = defaultPetBounds();
  pet = new BrowserWindow({
    ...bounds,
    show: false,
    frame: false,
    transparent: true,
    resizable: false,
    movable: true,
    minimizable: false,
    maximizable: false,
    fullscreenable: false,
    skipTaskbar: true,
    alwaysOnTop: true,
    hasShadow: false,
    backgroundColor: '#00000000',
    type: process.platform === 'darwin' ? 'panel' : undefined,
    webPreferences: {
      preload: path.join(__dirname, '..', 'preload', 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      backgroundThrottling: false,
      spellcheck: false
    }
  });

  pet.loadFile(path.join(__dirname, '..', 'renderer', 'pet.html'));
  pet.setAlwaysOnTop(true, 'floating');
  pet.setIgnoreMouseEvents(true, { forward: true });
  if (process.platform === 'darwin') {
    pet.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  }

  petInputHook = createInputHook(handlePetInput, () => petDragging);
  pet.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  pet.webContents.on('will-navigate', (event) => event.preventDefault());
  pet.webContents.on('context-menu', (event) => {
    event.preventDefault();
    showPetMenu();
  });
  pet.webContents.on('did-finish-load', applyPetSettings);

  pet.on('move', () => {
    if (petDragging) return;
    clearTimeout(petMoveTimer);
    petMoveTimer = setTimeout(savePetBounds, 220);
  });

  pet.on('close', (event) => {
    if (quitting) return;
    event.preventDefault();
    updatePetSettings({ petEnabled: false });
  });

  pet.on('closed', () => {
    stopPetDrag();
    if (petInputHook) {
      petInputHook.stop();
      petInputHook = null;
    }
    pet = null;
  });
}

function keepPetOnScreen() {
  if (!pet || pet.isDestroyed()) return;
  const current = pet.getBounds();
  const display = screen.getDisplayMatching(current);
  const area = display.workArea;
  const x = clamp(current.x, area.x, area.x + area.width - current.width);
  const y = clamp(current.y, area.y, area.y + area.height - current.height);
  if (x !== current.x || y !== current.y) pet.setPosition(x, y, false);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function collapsedShelfSize(edge) {
  const horizontal = edge === 'top' || edge === 'bottom';
  return horizontal
    ? { width: SHELF.collapsedLength, height: SHELF.collapsedThickness }
    : { width: SHELF.collapsedThickness, height: SHELF.collapsedLength };
}

function shelfDockPayload() {
  return store.settings().shelfDock;
}

function sendShelfDock() {
  if (!topShelf || topShelf.isDestroyed()) return;
  topShelf.webContents.send('shelf:dock', shelfDockPayload());
}

function shelfBounds(mode) {
  const dock = store.settings().shelfDock;
  const current = topShelf && !topShelf.isDestroyed() ? topShelf.getBounds() : null;
  const display = mode === 'settings' || !current
    ? screen.getDisplayNearestPoint(screen.getCursorScreenPoint())
    : screen.getDisplayMatching(current);
  const area = display.workArea;
  const horizontalEdge = dock.edge === 'top' || dock.edge === 'bottom';

  if (mode === 'collapsed') {
    const size = collapsedShelfSize(dock.edge);
    const centerX = area.x + area.width * dock.offset;
    const centerY = area.y + area.height * dock.offset;
    const x = horizontalEdge
      ? clamp(centerX - size.width / 2, area.x, area.x + area.width - size.width)
      : dock.edge === 'left'
        ? area.x
        : area.x + area.width - size.width;
    const y = horizontalEdge
      ? dock.edge === 'top'
        ? area.y
        : area.y + area.height - size.height
      : clamp(centerY - size.height / 2, area.y, area.y + area.height - size.height);

    return {
      x: Math.round(x),
      y: Math.round(y),
      width: size.width,
      height: size.height
    };
  }

  const requested = SHELF[mode] || SHELF.bar;
  const width = Math.min(requested.width, area.width - 16);
  const height = Math.min(requested.height, area.height - 16);

  if (mode === 'settings') {
    return {
      x: Math.round(area.x + (area.width - width) / 2),
      y: Math.round(area.y + (area.height - height) / 2),
      width,
      height
    };
  }

  const centerX = area.x + area.width * dock.offset;
  const centerY = area.y + area.height * dock.offset;
  const x = horizontalEdge
    ? clamp(centerX - width / 2, area.x + 8, area.x + area.width - width - 8)
    : dock.edge === 'left'
      ? area.x
      : area.x + area.width - width;
  const y = horizontalEdge
    ? dock.edge === 'top'
      ? area.y
      : area.y + area.height - height
    : clamp(
        centerY - (height - 12 - 77),
        area.y + 8,
        area.y + area.height - height - 8
      );

  return {
    x: Math.round(x),
    y: Math.round(y),
    width,
    height
  };
}

function positionShelf(mode = shelfMode) {
  if (!topShelf || topShelf.isDestroyed()) return;
  const current = topShelf.getBounds();
  const next = shelfBounds(mode);
  if (
    current.x === next.x &&
    current.y === next.y &&
    current.width === next.width &&
    current.height === next.height
  ) {
    return;
  }
  shelfPositioning = true;
  topShelf.setBounds(next, false);
  setTimeout(() => {
    shelfPositioning = false;
  }, 80);
}

function snapShelfToEdge() {
  if (
    !topShelf ||
    topShelf.isDestroyed() ||
    !['bar', 'popover'].includes(shelfMode)
  ) {
    return;
  }
  const bounds = topShelf.getBounds();
  const display = screen.getDisplayMatching(bounds);
  const area = display.workArea;
  const distances = {
    top: Math.abs(bounds.y - area.y),
    right: Math.abs(area.x + area.width - (bounds.x + bounds.width)),
    bottom: Math.abs(area.y + area.height - (bounds.y + bounds.height)),
    left: Math.abs(bounds.x - area.x)
  };
  const edge = Object.entries(distances).sort((a, b) => a[1] - b[1])[0][0];
  const offset = edge === 'top' || edge === 'bottom'
    ? (bounds.x + bounds.width / 2 - area.x) / area.width
    : (bounds.y + bounds.height / 2 - area.y) / area.height;

  store.updateSettings({
    shelfDock: {
      edge,
      offset: clamp(offset, 0.1, 0.9)
    }
  });
  sendShelfDock();
  setShelfMode('collapsed');
}

function setShelfMode(mode) {
  if (!topShelf || topShelf.isDestroyed()) return;
  if (!['collapsed', 'bar', 'popover', 'manage', 'settings'].includes(mode)) return;
  if (mode === shelfMode && topShelf.isVisible()) return;
  if (shelfMode === 'settings' && mode !== 'settings' && dialogOpen) return;

  clearTimeout(shelfResizeTimer);
  clearTimeout(shelfMoveTimer);
  shelfMode = mode;
  topShelf.webContents.send('shelf:mode', mode);
  sendShelfDock();

  if (mode === 'collapsed') {
    shelfResizeTimer = setTimeout(() => positionShelf('collapsed'), 90);
    return;
  }

  positionShelf(mode);
  if (mode === 'settings' || mode === 'manage') {
    topShelf.show();
    topShelf.focus();
  } else {
    topShelf.showInactive();
  }
}

function applyFullscreenState(active) {
  if (active === fullscreenActive) return;
  fullscreenActive = active;

  if (active) {
    shelfMode = 'collapsed';
    if (topShelf && !topShelf.isDestroyed()) {
      topShelf.webContents.send('shelf:mode', 'collapsed');
      topShelf.hide();
    }
    if (pet && !pet.isDestroyed()) pet.hide();
    return;
  }

  shelfMode = 'collapsed';
  if (topShelf && !topShelf.isDestroyed()) {
    topShelf.webContents.send('shelf:mode', 'collapsed');
    positionShelf('collapsed');
    topShelf.setAlwaysOnTop(true, 'screen-saver');
    topShelf.showInactive();
  }
  applyPetSettings();
}

function startFullscreenWatcher() {
  if (process.platform !== 'win32' || fullscreenWatcher) return;

  const script = String.raw`
param([int]$ParentPid)

Add-Type @"
using System;
using System.Runtime.InteropServices;

public static class BucketFullscreen {
  [StructLayout(LayoutKind.Sequential)]
  public struct RECT {
    public int Left;
    public int Top;
    public int Right;
    public int Bottom;
  }

  [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Auto)]
  public struct MONITORINFO {
    public int cbSize;
    public RECT rcMonitor;
    public RECT rcWork;
    public uint dwFlags;
  }

  [DllImport("user32.dll")]
  private static extern IntPtr GetForegroundWindow();

  [DllImport("user32.dll")]
  private static extern bool GetWindowRect(IntPtr hWnd, out RECT rect);

  [DllImport("user32.dll")]
  private static extern IntPtr MonitorFromWindow(IntPtr hWnd, uint flags);

  [DllImport("user32.dll")]
  private static extern bool GetMonitorInfo(IntPtr hMonitor, ref MONITORINFO info);

  [DllImport("user32.dll")]
  private static extern bool SetProcessDPIAware();

  [DllImport("user32.dll", EntryPoint = "GetWindowLongPtrW")]
  private static extern IntPtr GetWindowLongPtr(IntPtr hWnd, int nIndex);

  static BucketFullscreen() {
    try { SetProcessDPIAware(); } catch {}
  }

  public static bool IsFullscreen() {
    IntPtr handle = GetForegroundWindow();
    if (handle == IntPtr.Zero) return false;
    RECT rect;
    if (!GetWindowRect(handle, out rect)) return false;
    IntPtr monitor = MonitorFromWindow(handle, 2);
    MONITORINFO info = new MONITORINFO();
    info.cbSize = Marshal.SizeOf(typeof(MONITORINFO));
    if (!GetMonitorInfo(monitor, ref info)) return false;
    IntPtr style = GetWindowLongPtr(handle, -16);
    const long WS_CAPTION = 0x00C00000L;
    const int tolerance = 2;
    bool coversMonitor = rect.Left <= info.rcMonitor.Left + tolerance &&
      rect.Top <= info.rcMonitor.Top + tolerance &&
      rect.Right >= info.rcMonitor.Right - tolerance &&
      rect.Bottom >= info.rcMonitor.Bottom - tolerance;
    return coversMonitor && (style.ToInt64() & WS_CAPTION) == 0;
  }
}
"@

while (Get-Process -Id $ParentPid -ErrorAction SilentlyContinue) {
  if ([BucketFullscreen]::IsFullscreen()) {
    [Console]::WriteLine("1")
  } else {
    [Console]::WriteLine("0")
  }
  Start-Sleep -Milliseconds 600
}
`;

  const scriptPath = path.join(app.getPath('temp'), 'bucket-fullscreen-watcher.ps1');
  try {
    fs.writeFileSync(scriptPath, script, 'utf8');
  } catch (error) {
    console.error('[bucket] failed to write fullscreen watcher', error);
    return;
  }

  const start = () => {
    if (quitting) return;
    fullscreenCandidate = null;
    fullscreenSamples = 0;
    fullscreenWatcher = spawn(
      'powershell.exe',
      [
        '-NoLogo',
        '-NoProfile',
        '-NonInteractive',
        '-ExecutionPolicy',
        'Bypass',
        '-File',
        scriptPath,
        '-ParentPid',
        String(process.pid)
      ],
      {
        windowsHide: true,
        stdio: ['ignore', 'pipe', 'ignore']
      }
    );

    fullscreenWatcher.stdout.setEncoding('utf8');
    fullscreenWatcher.stdout.on('data', (chunk) => {
      for (const line of String(chunk).split(/\r?\n/)) {
        const value = line.trim();
        if (value !== '0' && value !== '1') continue;
        const active = value === '1';
        if (active === fullscreenCandidate) {
          fullscreenSamples += 1;
        } else {
          fullscreenCandidate = active;
          fullscreenSamples = 1;
        }
        if (fullscreenSamples >= 2 && active !== fullscreenActive) {
          applyFullscreenState(active);
        }
      }
    });

    fullscreenWatcher.on('exit', () => {
      fullscreenWatcher = null;
      if (!quitting) {
        clearTimeout(fullscreenRefreshTimer);
        fullscreenRefreshTimer = setTimeout(start, 2500);
      }
    });
  };

  start();
}

function positionPanel() {
  const cursor = screen.getCursorScreenPoint();
  const display = screen.getDisplayNearestPoint(cursor);
  const area = display.workArea;
  const gap = 12;

  let x = cursor.x + gap;
  let y = cursor.y + gap;
  if (x + WINDOW.width > area.x + area.width) x = cursor.x - WINDOW.width - gap;
  if (y + WINDOW.height > area.y + area.height) y = area.y + area.height - WINDOW.height - gap;
  x = Math.max(area.x + gap, x);
  y = Math.max(area.y + gap, y);

  panel.setPosition(Math.round(x), Math.round(y), false);
}

function showPanel() {
  if (!panel || panel.isDestroyed()) return;
  if (topShelf && !topShelf.isDestroyed() && shelfMode !== 'collapsed') {
    setShelfMode('collapsed');
  }
  positionPanel();
  panel.show();
  panel.focus();
  if (process.platform === 'darwin' && app.focus) app.focus({ steal: true });
  panel.webContents.send('panel:shown');
}

function hidePanel() {
  if (!panel || panel.isDestroyed()) return;
  panel.hide();
}

function togglePanel() {
  if (!panel) return;
  if (panel.isVisible()) hidePanel();
  else showPanel();
}

function registerHotkey() {
  try {
    hotkeyOk = globalShortcut.register(HOTKEY, togglePanel);
  } catch (_) {
    hotkeyOk = false;
  }
  if (!hotkeyOk) {
    try {
      new Notification({
        title: 'bucket',
        body: 'Ctrl+Shift+Space 被其他程序占用了。可以从托盘打开面板。'
      }).show();
    } catch (_) {
      /* notifications are best-effort */
    }
  }
}

function createTray() {
  const iconPath = path.join(ASSETS, 'tray.png');
  if (!fs.existsSync(iconPath)) return;

  tray = new Tray(nativeImage.createFromPath(iconPath));
  tray.setToolTip('bucket');
  tray.on('click', () => togglePanel());
  refreshTrayMenu();
}

function showShelfSettings() {
  if (!topShelf || topShelf.isDestroyed()) return;
  setShelfMode('settings');
  topShelf.show();
  topShelf.focus();
}

function refreshTrayMenu() {
  if (!tray) return;
  tray.setContextMenu(
    Menu.buildFromTemplate([
      {
        label: '设置',
        click: showShelfSettings
      },
      {
        label: store.settings().petEnabled === false ? '显示桌面伙伴' : '隐藏桌面伙伴',
        click: () => updatePetSettings({
          petEnabled: store.settings().petEnabled === false
        })
      },
      {
        label: learningPaused ? '继续学习记录' : '暂停学习记录',
        click: () => {
          learningPaused = !learningPaused;
          refreshTrayMenu();
        }
      },
      { type: 'separator' },
      { label: '退出 bucket', click: () => quit() }
    ])
  );
}

function applyLoginItem() {
  if (!app.isPackaged) return;
  const marker = path.join(app.getPath('userData'), 'login-item-initialized');
  if (fs.existsSync(marker)) return;
  try {
    app.setLoginItemSettings({ openAtLogin: true });
    fs.writeFileSync(marker, '1');
    refreshTrayMenu();
  } catch (_) {
    /* ignore */
  }
}

function setLoginItem(enabled) {
  try {
    app.setLoginItemSettings({ openAtLogin: !!enabled });
  } catch (_) {
    /* ignore */
  }
  refreshTrayMenu();
}

function quit() {
  quitting = true;
  app.quit();
}

function dragIconName(count) {
  if (count <= 1) return 'drag-1.png';
  if (count <= 9) return 'drag-' + count + '.png';
  return 'drag-many.png';
}

async function openFile(id) {
  const file = store.get(id);
  if (!file) return false;
  if (!learningPaused) {
    store.recordEvents([id], 'open');
    broadcastLibraryChanged();
  }
  const error = await shell.openPath(file.path);
  return !error;
}

async function syncGroupPath(id, groupPath) {
  if (!groupPath) {
    const cleared = store.updateGroup(id, { path: '' });
    if (cleared) broadcastLibraryChanged();
    return cleared;
  }
  const paths = await listNestedFiles(groupPath);
  const imported = store.addFiles(paths, pinyin);
  const updated = store.updateGroup(id, { path: groupPath });
  if (updated) broadcastLibraryChanged();
  return updated ? { ...updated, imported } : null;
}

function sendToWindows(channel, payload) {
  for (const win of [panel, topShelf]) {
    if (win && !win.isDestroyed()) win.webContents.send(channel, payload);
  }
}

function broadcastLibraryChanged() {
  sendToWindows('library:changed');
}

/* ---------- IPC ---------- */

ipcMain.handle('library:list', () => {
  const files = rankFiles(store.files(), store.events(), Date.now()).map((file) => ({
    ...file,
    fileUrl: file.kind === 'image' ? pathToFileURL(file.path).href : null
  }));
  return {
    files,
    groups: store.groups(),
    settings: store.settings(),
    hotkey: HOTKEY,
    hotkeyOk
  };
});

ipcMain.handle('library:add-dialog', async (event) => {
  dialogOpen = true;
  try {
    const parent = BrowserWindow.fromWebContents(event.sender) || panel;
    const result = await dialog.showOpenDialog(parent, {
      title: '添加到 bucket',
      buttonLabel: '添加',
      properties: ['openFile', 'multiSelections']
    });
    if (result.canceled || !result.filePaths.length) return { added: 0 };
    const added = store.addFiles(result.filePaths, pinyin);
    if (added) broadcastLibraryChanged();
    return { added };
  } finally {
    dialogOpen = false;
  }
});

ipcMain.handle('library:add-paths', (_event, paths) => {
  if (!Array.isArray(paths)) return { added: 0 };
  const safe = paths.filter((item) => typeof item === 'string').slice(0, 200);
  const added = store.addFiles(safe, pinyin);
  if (added) broadcastLibraryChanged();
  return { added };
});

ipcMain.handle('library:open', (_event, id) => openFile(id));

ipcMain.handle('library:reveal', (_event, id) => {
  const file = store.get(id);
  if (file) shell.showItemInFolder(file.path);
  return true;
});

ipcMain.handle('library:remove', (_event, id) => {
  const removed = store.remove(id);
  if (removed) broadcastLibraryChanged();
  return removed;
});

ipcMain.handle('library:toggle-pin', (_event, id) => {
  const file = store.togglePin(id);
  if (file) broadcastLibraryChanged();
  return file ? { pinned: !!file.pinned } : null;
});

ipcMain.handle('shelf:choose-group-path', async (event, id) => {
  const group = store.getGroup(id);
  if (!group) return null;

  dialogOpen = true;
  try {
    const parent = BrowserWindow.fromWebContents(event.sender) || topShelf;
    const result = await dialog.showOpenDialog(parent, {
      title: '选择存放文件夹',
      buttonLabel: '选择',
      defaultPath: group.path || app.getPath('documents'),
      properties: ['openDirectory', 'createDirectory']
    });
    if (result.canceled || !result.filePaths.length) return group;
    return syncGroupPath(id, result.filePaths[0]);
  } finally {
    dialogOpen = false;
  }
});

ipcMain.handle('shelf:update-group', async (_event, id, patch) => {
  const current = store.getGroup(id);
  if (!current || !patch || typeof patch !== 'object') return current;
  if (typeof patch.path === 'string' && patch.path !== current.path) {
    const { path: nextPath, ...rest } = patch;
    if (Object.keys(rest).length) store.updateGroup(id, rest);
    return syncGroupPath(id, nextPath);
  }
  const updated = store.updateGroup(id, patch);
  if (updated) broadcastLibraryChanged();
  return updated;
});

ipcMain.handle('shelf:update-settings', (_event, patch) => {
  const settings = store.updateSettings(patch);
  applyPetSettings();
  broadcastLibraryChanged();
  return settings;
});

ipcMain.handle('pet:get-settings', () => petSettingsPayload());

ipcMain.handle('pet:update-settings', (_event, patch) => {
  const next = {};
  if (patch && typeof patch === 'object') {
    if (typeof patch.petEnabled === 'boolean') next.petEnabled = patch.petEnabled;
  }
  return updatePetSettings(next);
});

ipcMain.on('pet:set-click-through', (event, ignore) => {
  if (!pet || pet.isDestroyed() || event.sender !== pet.webContents) return;
  if (ignore) pet.setIgnoreMouseEvents(true, { forward: true });
  else pet.setIgnoreMouseEvents(false);
});

ipcMain.on('pet:drag-start', (event) => {
  if (!pet || pet.isDestroyed() || event.sender !== pet.webContents) return;
  startPetDrag();
});

ipcMain.on('pet:drag-end', (event) => {
  if (!pet || pet.isDestroyed() || event.sender !== pet.webContents) return;
  stopPetDrag();
});

ipcMain.on('panel:hide', () => hidePanel());

ipcMain.on('shelf:set-mode', (_event, mode) => setShelfMode(mode));

ipcMain.on('shelf:open-panel', () => showPanel());

ipcMain.on('drag:start', (event, ids) => {
  if (!Array.isArray(ids) || !ids.length) return;
  const files = store.byIds(ids).filter((file) => {
    try {
      return fs.statSync(file.path).isFile() || fs.statSync(file.path).isDirectory();
    } catch (_) {
      return false;
    }
  });
  if (!files.length) return;

  dragging = true;
  try {
    const icon = nativeImage.createFromPath(
      path.join(ASSETS, 'drag', dragIconName(files.length))
    );
    event.sender.startDrag({ files: files.map((file) => file.path), icon });
    if (!learningPaused) {
      store.recordEvents(files.map((file) => file.id), 'drag');
      broadcastLibraryChanged();
    }
  } catch (error) {
    console.error('[bucket] startDrag failed', error);
  } finally {
    dragging = false;
    // Windows runs the drag as a blocking modal loop, so the panel can be
    // dismissed as soon as startDrag returns. Other platforms may hand the
    // session off asynchronously; leave the panel visible there and let the
    // normal blur handling take over.
    if (process.platform === 'win32') {
      setTimeout(() => {
        if (menuOpen) return;
        if (event.sender === panel.webContents) hidePanel();
        if (event.sender === topShelf.webContents) setShelfMode('bar');
      }, 80);
    }
  }
});

ipcMain.on('menu:file', (event, id) => {
  const file = store.get(id);
  if (!file) return;

  const parent = BrowserWindow.fromWebContents(event.sender) || panel;
  menuOpen = true;
  const menu = Menu.buildFromTemplate([
    { label: '打开', click: () => openFile(id) },
    {
      label: file.pinned ? '取消钉选' : '钉选到最前',
      click: () => {
        store.togglePin(id);
        broadcastLibraryChanged();
      }
    },
    { label: '在文件夹中显示', click: () => shell.showItemInFolder(file.path) },
    { type: 'separator' },
    {
      label: '从桶里移除',
      click: () => {
        store.remove(id);
        broadcastLibraryChanged();
      }
    }
  ]);
  menu.popup({
    window: parent,
    callback: () => {
      menuOpen = false;
      broadcastLibraryChanged();
    }
  });
});

/* ---------- app lifecycle ---------- */

app.on('before-quit', () => {
  quitting = true;
  stopPetDrag();
  if (petInputHook) {
    petInputHook.stop();
    petInputHook = null;
  }
  clearTimeout(fullscreenRefreshTimer);
  if (fullscreenWatcher) {
    fullscreenWatcher.kill();
    fullscreenWatcher = null;
  }
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

app.on('window-all-closed', () => {
  /* keep running in the tray */
});

app.on('activate', () => {
  showPanel();
});

'use strict';

const { contextBridge, ipcRenderer, webUtils } = require('electron');

contextBridge.exposeInMainWorld('bucket', {
  list: () => ipcRenderer.invoke('library:list'),
  addViaDialog: () => ipcRenderer.invoke('library:add-dialog'),
  addPaths: (paths) => ipcRenderer.invoke('library:add-paths', paths),
  open: (id) => ipcRenderer.invoke('library:open', id),
  reveal: (id) => ipcRenderer.invoke('library:reveal', id),
  remove: (id) => ipcRenderer.invoke('library:remove', id),
  togglePin: (id) => ipcRenderer.invoke('library:toggle-pin', id),
  showMenu: (id) => ipcRenderer.send('menu:file', id),
  startDrag: (ids) => ipcRenderer.send('drag:start', ids),
  hide: () => ipcRenderer.send('panel:hide'),
  setShelfMode: (mode) => ipcRenderer.send('shelf:set-mode', mode),
  openShelfPanel: () => ipcRenderer.send('shelf:open-panel'),
  chooseGroupPath: (id) => ipcRenderer.invoke('shelf:choose-group-path', id),
  updateGroup: (id, patch) => ipcRenderer.invoke('shelf:update-group', id, patch),
  updateShelfSettings: (patch) => ipcRenderer.invoke('shelf:update-settings', patch),
  getPetSettings: () => ipcRenderer.invoke('pet:get-settings'),
  updatePetSettings: (patch) => ipcRenderer.invoke('pet:update-settings', patch),
  setPetClickThrough: (ignore) => ipcRenderer.send('pet:set-click-through', Boolean(ignore)),
  startPetDrag: () => ipcRenderer.send('pet:drag-start'),
  endPetDrag: () => ipcRenderer.send('pet:drag-end'),
  getPathForFile: (file) => {
    try {
      return webUtils.getPathForFile(file);
    } catch (_) {
      return '';
    }
  },
  onShown: (callback) => ipcRenderer.on('panel:shown', () => callback()),
  onChanged: (callback) => ipcRenderer.on('library:changed', () => callback()),
  onHotkeyFailed: (callback) => ipcRenderer.on('hotkey:failed', () => callback()),
  onShelfMode: (callback) => ipcRenderer.on('shelf:mode', (_event, mode) => callback(mode)),
  onShelfDock: (callback) => ipcRenderer.on('shelf:dock', (_event, dock) => callback(dock)),
  onPetSettings: (callback) => ipcRenderer.on('pet:settings', (_event, settings) => callback(settings)),
  onPetInput: (callback) => ipcRenderer.on('pet:input', (_event, event) => callback(event)),
  onPetDragState: (callback) => ipcRenderer.on('pet:drag-state', (_event, active) => callback(active)),
  onPetDragVelocity: (callback) => ipcRenderer.on('pet:drag-velocity', (_event, vx, vy) => callback(vx, vy)),
  onPetCall: (callback) => ipcRenderer.on('pet:call', () => callback())
});

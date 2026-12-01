/*
 * From Uiverse.io by byllzz - https://uiverse.io/byllzz/great-wombat-13
 * MIT License, Copyright (c) byllzz (Bilal Malik)
 */
'use strict';

const root = document.getElementById('shelfRoot');
const sensor = document.getElementById('edgeSensor');
const shelfStage = document.getElementById('shelfStage');
const foldersEl = document.getElementById('shelfFolders');
const manageView = document.getElementById('manageView');
const manageTitle = document.getElementById('manageTitle');
const manageSearchInput = document.getElementById('manageSearchInput');
const closeManageButton = document.getElementById('closeManageButton');
const manageList = document.getElementById('manageList');
const manageEmpty = document.getElementById('manageEmpty');
const manageCount = document.getElementById('manageCount');
const settingsView = document.getElementById('settingsView');
const settingsGroupsEl = document.getElementById('settingsGroups');
const groupNameEl = document.getElementById('settingsGroupName');
const groupPathText = document.getElementById('groupPathText');
const contentSelect = document.getElementById('groupContentSelect');
const autoOrganizeToggle = document.getElementById('autoOrganizeToggle');
const shelfHoverToggle = document.getElementById('shelfHoverToggle');
const petEnabledToggle = document.getElementById('petEnabledToggle');
const changePathButton = document.getElementById('changePathButton');
const closeSettingsButton = document.getElementById('closeSettingsButton');
const settingsDoneButton = document.getElementById('settingsDoneButton');

const TOPSHELF_GROUP = {
  id: 'topshelf',
  name: 'TopShelf',
  color: 'slate',
  content: 'recent',
  path: '',
  dropAction: 'copy',
  autoOrganize: false,
  special: true
};

const KIND_SETS = {
  documents: new Set(['pdf', 'doc', 'sheet', 'slide']),
  common: new Set(['pdf', 'doc']),
  design: new Set(['image', 'video'])
};

const FALLBACK_GROUPS = [
  {
    id: 'work',
    name: '工作项目',
    color: 'blue',
    content: 'documents',
    path: '',
    dropAction: 'move',
    autoOrganize: true
  },
  {
    id: 'design',
    name: '设计素材',
    color: 'purple',
    content: 'design',
    path: '',
    dropAction: 'copy',
    autoOrganize: true
  },
  {
    id: 'common',
    name: '常用文档',
    color: 'green',
    content: 'common',
    path: '',
    dropAction: 'move',
    autoOrganize: true
  },
  {
    id: 'pending',
    name: '待整理',
    color: 'orange',
    content: 'all',
    path: '',
    dropAction: 'move',
    autoOrganize: false
  },
  {
    id: 'favorites',
    name: '个人收藏',
    color: 'steel',
    content: 'pinned',
    path: '',
    dropAction: 'copy',
    autoOrganize: true
  }
];

const DEMO_FILES = [
  { id: 'demo-1', name: '合同-最终版.pdf', kind: 'pdf', size: 1195376, folder: '下载', usageCount: 7, score: 8.4, lastUsedAt: 1 },
  { id: 'demo-2', name: '品牌规范-v3.pdf', kind: 'pdf', size: 3565158, folder: '桌面', usageCount: 4, score: 5.1, lastUsedAt: 2 },
  { id: 'demo-3', name: '预算表-2027.xlsx', kind: 'sheet', size: 892928, folder: '工作/财务', usageCount: 3, score: 3.8, lastUsedAt: 3 },
  { id: 'demo-4', name: '产品首屏.png', kind: 'image', size: 4382720, folder: '截图', usageCount: 2, score: 2.5, lastUsedAt: 4 },
  { id: 'demo-5', name: '需求评审.mp4', kind: 'video', size: 134217728, folder: '会议' },
  { id: 'demo-6', name: '一周复盘.docx', kind: 'doc', size: 231424, folder: '桌面' },
  { id: 'demo-7', name: '设计参考', kind: 'folder', size: 0, folder: '归档', pinned: true, usageCount: 1, score: 1.2, lastUsedAt: 5 }
];

let files = [];
let groups = FALLBACK_GROUPS.map((group) => ({ ...group }));
let settings = {
  shelfHover: true,
  shelfDock: { edge: 'top', offset: 0.5 },
  petEnabled: true
};
let activeGroupId = groups[0].id;
let activeSlot = null;
let mode = 'collapsed';
let folderCloseTimer = null;
let showTimer = null;
let collapseTimer = null;
let manageQuery = '';
let manageGroupId = TOPSHELF_GROUP.id;
let suppressFolderOpenUntil = 0;

function demoApi() {
  return {
    list: async () => ({ files: DEMO_FILES, groups, settings, hotkeyOk: true }),
    addViaDialog: async () => ({ added: 0 }),
    open: async () => true,
    showMenu: () => {},
    startDrag: () => {},
    openShelfPanel: () => setMode('collapsed'),
    chooseGroupPath: async (id) => groups.find((group) => group.id === id) || null,
    updateGroup: async (id, patch) => {
      const group = groups.find((item) => item.id === id);
      if (!group) return null;
      Object.assign(group, patch);
      return { ...group };
    },
    updateShelfSettings: async (patch) => {
      Object.assign(settings, patch);
      return { ...settings };
    },
    setShelfMode: (nextMode) => setMode(nextMode),
    onChanged: () => {},
    onShelfMode: () => {},
    onShelfDock: () => {}
  };
}

const api = window.bucket || demoApi();

function esc(value) {
  return String(value).replace(/[&<>"]/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;'
  }[char]));
}

function extensionOf(name) {
  const match = /\.([^.\\/]+)$/.exec(name);
  return match ? match[1].toUpperCase() : 'FILE';
}

function formatSize(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '文件夹';
  if (bytes >= 1024 * 1024 * 1024) {
    return (bytes / (1024 * 1024 * 1024)).toFixed(1) + ' GB';
  }
  if (bytes >= 1024 * 1024) {
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }
  if (bytes >= 1024) {
    return Math.max(1, Math.round(bytes / 1024)) + ' KB';
  }
  return bytes + ' B';
}

function fileIcon(kind, className = 'uiverse-file-icon') {
  switch (kind) {
    case 'image':
      return '<svg class="' + className + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>';
    case 'video':
      return '<svg class="' + className + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2"></rect></svg>';
    case 'slide':
      return '<svg class="' + className + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>';
    case 'sheet':
      return '<svg class="' + className + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"></rect><path d="M3 9h18M9 9v11M15 9v11"></path></svg>';
    case 'folder':
      return '<svg class="' + className + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h7l2 2h9v10H3z"></path></svg>';
    default:
      return '<svg class="' + className + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>';
  }
}

function totalGroups() {
  return [TOPSHELF_GROUP, ...groups];
}

function groupById(id) {
  return totalGroups().find((group) => group.id === id) || null;
}

function normalizePath(value) {
  return String(value || '')
    .replace(/\\/g, '/')
    .replace(/\/+$/, '')
    .toLowerCase();
}

function isWithinPath(filePath, rootPath) {
  const file = normalizePath(filePath);
  const root = normalizePath(rootPath);
  return !!root && (file === root || file.startsWith(root + '/'));
}

function topShelfFiles() {
  return files
    .filter((file) => file.usageCount > 0)
    .sort((a, b) =>
      (b.score - a.score) ||
      (b.lastUsedAt - a.lastUsedAt) ||
      a.name.localeCompare(b.name, 'zh')
    );
}

function groupPool(group) {
  if (group.content === 'recent') return topShelfFiles();

  let pool = files;
  if (group.path) {
    pool = pool.filter((file) => isWithinPath(file.path, group.path));
  }

  if (group.content === 'pinned') return pool.filter((file) => file.pinned);
  if (KIND_SETS[group.content]) {
    return pool.filter((file) => KIND_SETS[group.content].has(file.kind));
  }
  return pool.slice();
}

function displayFilePath(file, group) {
  if (!group.path || !isWithinPath(file.path, group.path)) {
    return file.folder || '本地文件';
  }
  const root = String(group.path).replace(/\\/g, '/').replace(/\/+$/, '');
  const full = String(file.path).replace(/\\/g, '/');
  const relative = full.slice(root.length + 1);
  const parts = relative.split('/');
  parts.pop();
  return parts.length ? parts.join('/') : (file.folder || '本地文件');
}

function filesForGroup(group) {
  return groupPool(group).slice(0, 5);
}

function filesForManage(group) {
  return group ? groupPool(group) : [];
}

function fileMarkup(file, index) {
  const tag = extensionOf(file.name) + ' / ' + formatSize(file.size);
  return (
    '<div class="uiverse-file uiverse-file-' + (index + 1) + '" draggable="true" data-file-id="' +
    esc(file.id) + '" data-file-name="' + esc(file.name) + '" title="' + esc(file.name) + '">' +
    '<div class="uiverse-shine"></div>' +
    fileIcon(file.kind) +
    '<div class="uiverse-file-text">' + esc(file.name) + '</div>' +
    '<div class="uiverse-file-tag">' + esc(tag) + '</div>' +
    '</div>'
  );
}

function folderMarkup(group) {
  const groupFiles = filesForGroup(group);
  return (
    '<div class="folder-slot tone-' + esc(group.color) + '" data-group-id="' + esc(group.id) + '">' +
    '<label class="uiverse-folder-card" data-folder-card role="button" tabindex="0" aria-label="管理' + esc(group.name) + '">' +
    '<input class="uiverse-folder-toggle" type="checkbox">' +
    '<div class="uiverse-folder-container">' +
    '<svg class="uiverse-folder-back" viewBox="0 0 50 40" fill="none" aria-hidden="true"><path d="M0 4C0 1.79086 1.79086 0 4 0H16.524C17.721 0 18.8415 0.54051 19.574 1.4673L22.426 5.0654C23.1585 5.99219 24.279 6.5327 25.476 6.5327H46C48.2091 6.5327 50 8.32356 50 10.5327V36C50 38.2091 48.2091 40 46 40H4C1.79086 40 0 38.2091 0 36V4Z" fill="#0056b3"></path></svg>' +
    '<div class="uiverse-folder-search">' +
    '<svg class="uiverse-search-icon" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' +
    '<input class="uiverse-search-input" type="text" placeholder="搜索" aria-label="搜索 ' + esc(group.name) + '">' +
    '</div>' +
    groupFiles.map(fileMarkup).join('') +
    (groupFiles.length ? '' : '<div class="uiverse-empty">没有文件</div>') +
    '<div class="uiverse-folder-front-wrapper">' +
    '<svg class="uiverse-folder-front" viewBox="0 0 50 34" fill="none" aria-hidden="true"><path d="M0 4C0 1.79086 1.79086 0 4 0H46C48.2091 0 50 1.79086 50 4V30C50 32.2091 48.2091 34 46 34H4C1.79086 34 0 32.2091 0 30V4Z" fill="rgba(0, 123, 255, 0.68)"></path></svg>' +
    '<div class="uiverse-folder-name">' + esc(group.name) + '</div>' +
    '<div class="uiverse-counter"><div class="uiverse-status-dot"></div><span class="uiverse-counter-number">' +
    String(groupFiles.length).padStart(2, '0') +
    '</span></div>' +
    '</div></div></label></div>'
  );
}

function renderShelf() {
  foldersEl.innerHTML = totalGroups().map(folderMarkup).join('');
  bindFolderInteractions();
}

function settingsGroupMarkup(group) {
  return (
    '<button class="settings-group tone-' + esc(group.color) + '" type="button" data-settings-group="' +
    esc(group.id) + '">' +
    '<span class="settings-group-icon" aria-hidden="true"></span>' +
    '<span>' + esc(group.name) + '</span>' +
    '</button>'
  );
}

function renderSettingsGroups() {
  settingsGroupsEl.innerHTML = groups.map(settingsGroupMarkup).join('');
  settingsGroupsEl.querySelectorAll('[data-settings-group]').forEach((button) => {
    button.addEventListener('click', () => selectGroup(button.dataset.settingsGroup));
  });
}

function renderSettings() {
  renderSettingsGroups();
  shelfHoverToggle.checked = !!settings.shelfHover;
  renderPetSettings();
  const group = groups.find((item) => item.id === activeGroupId) || groups[0];
  if (!group) return;
  activeGroupId = group.id;
  groupNameEl.textContent = group.name;
  groupPathText.textContent = group.path || '尚未选择存放位置';
  contentSelect.value = group.content;
  autoOrganizeToggle.checked = !!group.autoOrganize;
  settingsGroupsEl.querySelectorAll('[data-settings-group]').forEach((button) => {
    button.classList.toggle('is-active', button.dataset.settingsGroup === group.id);
  });
  document.querySelectorAll('[data-drop-action]').forEach((button) => {
    button.classList.toggle('is-selected', button.dataset.dropAction === group.dropAction);
  });
}

function renderPetSettings() {
  petEnabledToggle.checked = settings.petEnabled !== false;
}

async function updatePetSettings(patch) {
  settings = await api.updateShelfSettings(patch);
  renderPetSettings();
}

function selectGroup(id) {
  if (!groups.some((group) => group.id === id)) return;
  activeGroupId = id;
  renderSettings();
}

function fileTone(kind) {
  if (kind === 'image' || kind === 'video') return 'tone-violet';
  if (kind === 'sheet') return 'tone-amber';
  if (kind === 'pdf' || kind === 'doc') return 'tone-red';
  return 'tone-cyan';
}

function manageFileMarkup(file, group) {
  return (
    '<button class="manage-file ' + fileTone(file.kind) + '" type="button" draggable="true" data-manage-file-id="' +
    esc(file.id) + '" data-file-name="' + esc(file.name) + '">' +
    '<span class="manage-file-icon">' + fileIcon(file.kind, '') + '</span>' +
    '<span class="manage-file-copy"><span class="manage-file-name">' + esc(file.name) +
    '</span><span class="manage-file-path">' + esc(displayFilePath(file, group)) +
    '</span></span></button>'
  );
}

function renderManage() {
  const group = groupById(manageGroupId) || TOPSHELF_GROUP;
  const query = manageQuery.toLowerCase().trim();
  const matched = filesForManage(group).filter(
    (file) => !query || file.name.toLowerCase().includes(query)
  );

  manageTitle.textContent = group.name;
  manageCount.textContent = matched.length + ' 个文件';
  manageEmpty.querySelector('strong').textContent = query ? '没有匹配文件' : '没有文件';

  if (matched.length) {
    manageList.hidden = false;
    manageEmpty.hidden = true;
    manageList.innerHTML = matched.map((file) => manageFileMarkup(file, group)).join('');
    bindManageFiles();
    return;
  }

  manageList.innerHTML = '';
  manageList.hidden = true;
  manageEmpty.hidden = false;
}

function setMode(nextMode) {
  if (!['collapsed', 'bar', 'popover', 'manage', 'settings'].includes(nextMode)) return;
  if (mode === nextMode && root.dataset.mode === nextMode) return;
  mode = nextMode;
  root.dataset.mode = nextMode;
  sensor.setAttribute('aria-expanded', String(nextMode !== 'collapsed'));
  manageView.hidden = nextMode !== 'manage';
  settingsView.hidden = nextMode !== 'settings';

  if (nextMode === 'manage') renderManage();
  if (nextMode === 'settings') renderSettings();
  if (nextMode === 'collapsed') closeAllFolders(false);
}

function openManage(groupId, focusSearch = false) {
  const group = groupById(groupId);
  if (!group) return;
  manageGroupId = group.id;
  manageQuery = '';
  manageSearchInput.value = '';
  suppressFolderOpenUntil = Date.now() + 400;
  closeAllFolders(false);
  setMode('manage');
  api.setShelfMode('manage');
  renderManage();
  if (focusSearch) {
    setTimeout(() => manageSearchInput.focus(), 120);
  }
}

function closeManage() {
  setMode('bar');
  api.setShelfMode('bar');
}

function openSettings() {
  closeAllFolders(false);
  setMode('settings');
  api.setShelfMode('settings');
  renderSettings();
}

function closeSettings() {
  setMode('bar');
  api.setShelfMode('bar');
}

function activateFolder(slot) {
  if (mode === 'manage' || mode === 'settings' || Date.now() < suppressFolderOpenUntil) {
    return;
  }
  clearTimeout(folderCloseTimer);
  clearTimeout(collapseTimer);
  if (activeSlot === slot) return;
  if (activeSlot && activeSlot !== slot) closeFolder(activeSlot, false);
  if (!slot) return;
  activeSlot = slot;
  slot.classList.add('is-active');
  slot.classList.remove('is-ready');
  clearTimeout(slot.readyTimer);
  const toggle = slot.querySelector('.uiverse-folder-toggle');
  clearTimeout(showTimer);
  showTimer = setTimeout(() => {
    if (activeSlot === slot) toggle.checked = true;
  }, 70);
  slot.readyTimer = setTimeout(() => {
    if (activeSlot === slot) slot.classList.add('is-ready');
  }, 720);
  setMode('popover');
  api.setShelfMode('popover');
}

function closeFolder(slot = activeSlot, syncMode = true) {
  if (!slot) return;
  slot.classList.remove('is-active');
  slot.classList.remove('is-ready');
  clearTimeout(slot.readyTimer);
  const toggle = slot.querySelector('.uiverse-folder-toggle');
  if (toggle) toggle.checked = false;
  slot.querySelectorAll('.uiverse-file.is-selected').forEach((file) => {
    file.classList.remove('is-selected');
  });
  if (activeSlot === slot) activeSlot = null;
  if (syncMode && mode === 'popover') {
    setMode('bar');
    api.setShelfMode('bar');
  }
}

function closeAllFolders(syncMode = true) {
  foldersEl.querySelectorAll('.folder-slot.is-active').forEach((slot) => {
    slot.classList.remove('is-active');
    slot.classList.remove('is-ready');
    clearTimeout(slot.readyTimer);
    const toggle = slot.querySelector('.uiverse-folder-toggle');
    if (toggle) toggle.checked = false;
    slot.querySelectorAll('.uiverse-file.is-selected').forEach((file) => {
      file.classList.remove('is-selected');
    });
  });
  activeSlot = null;
  if (syncMode && mode === 'popover') {
    setMode('bar');
    api.setShelfMode('bar');
  }
}

function scheduleCloseFolder(slot) {
  clearTimeout(folderCloseTimer);
  folderCloseTimer = setTimeout(() => {
    if (!slot || !slot.classList.contains('is-active')) return;
    if (slot.matches(':hover') || slot.contains(document.activeElement)) return;
    closeFolder(slot);
  }, 250);
}

function scheduleCollapse() {
  clearTimeout(collapseTimer);
  collapseTimer = setTimeout(() => {
    if (!['bar', 'popover'].includes(mode)) return;
    if (activeSlot && (activeSlot.matches(':hover') || activeSlot.contains(document.activeElement))) return;
    closeAllFolders(false);
    setMode('collapsed');
    api.setShelfMode('collapsed');
  }, 320);
}

function bindFolderInteractions() {
  foldersEl.querySelectorAll('.folder-slot').forEach((slot) => {
    const group = groupById(slot.dataset.groupId);
    const card = slot.querySelector('.uiverse-folder-card');
    const front = slot.querySelector('.uiverse-folder-front-wrapper');
    const searchInput = slot.querySelector('.uiverse-search-input');
    const searchableFiles = () => [...slot.querySelectorAll('.uiverse-file')];

    slot.addEventListener('mouseenter', () => activateFolder(slot));
    slot.addEventListener('mouseleave', () => scheduleCloseFolder(slot));
    slot.addEventListener('focusin', () => activateFolder(slot));
    slot.addEventListener('focusout', () => scheduleCloseFolder(slot));

    front.addEventListener('click', (event) => {
      if (event.target.closest('.uiverse-counter')) return;
      event.preventDefault();
      event.stopPropagation();
      if (!slot.classList.contains('is-ready') || !group) return;
      openManage(group.id, false);
    });

    card.addEventListener('click', (event) => {
      if (event.target.closest('.uiverse-file, .uiverse-folder-search, .uiverse-counter')) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      if (!slot.classList.contains('is-ready') || !group) return;
      openManage(group.id, false);
    });

    card.addEventListener('keydown', (event) => {
      if ((event.key === 'Enter' || event.key === ' ') && group) {
        event.preventDefault();
        if (!slot.classList.contains('is-ready')) return;
        openManage(group.id, false);
      }
    });

    searchInput.addEventListener('pointerdown', (event) => event.stopPropagation());
    searchInput.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      searchInput.focus();
    });
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.trim().toLowerCase();
      searchableFiles().forEach((file) => {
        file.hidden = !!query && !file.dataset.fileName.toLowerCase().includes(query);
      });
    });

    slot.querySelectorAll('.uiverse-file').forEach((file) => {
      file.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (!slot.classList.contains('is-ready')) return;
        if (!event.ctrlKey && !event.metaKey) {
          slot.querySelectorAll('.uiverse-file.is-selected').forEach((item) => {
            item.classList.remove('is-selected');
          });
        }
        file.classList.toggle('is-selected');
      });
      file.addEventListener('dblclick', (event) => {
        event.preventDefault();
        event.stopPropagation();
        api.open(file.dataset.fileId);
      });
      file.addEventListener('contextmenu', (event) => {
        event.preventDefault();
        event.stopPropagation();
        api.showMenu(file.dataset.fileId);
      });
      file.addEventListener('dragstart', (event) => {
        event.preventDefault();
        event.stopPropagation();
        const selected = [...slot.querySelectorAll('.uiverse-file.is-selected')]
          .map((item) => item.dataset.fileId);
        api.startDrag(
          selected.includes(file.dataset.fileId)
            ? selected
            : [file.dataset.fileId]
        );
      });
    });
  });
}

function bindManageFiles() {
  manageList.querySelectorAll('[data-manage-file-id]').forEach((item) => {
    item.addEventListener('click', (event) => {
      event.preventDefault();
      if (!event.ctrlKey && !event.metaKey) {
        manageList.querySelectorAll('.manage-file.is-selected').forEach((file) => {
          file.classList.remove('is-selected');
        });
      }
      item.classList.toggle('is-selected');
    });
    item.addEventListener('dblclick', (event) => {
      event.preventDefault();
      api.open(item.dataset.manageFileId);
    });
    item.addEventListener('contextmenu', (event) => {
      event.preventDefault();
      api.showMenu(item.dataset.manageFileId);
    });
    item.addEventListener('dragstart', (event) => {
      event.preventDefault();
      const selected = [...manageList.querySelectorAll('.manage-file.is-selected')]
        .map((file) => file.dataset.manageFileId);
      api.startDrag(
        selected.includes(item.dataset.manageFileId)
          ? selected
          : [item.dataset.manageFileId]
      );
    });
  });
}

async function updateActiveGroup(patch) {
  const updated = await api.updateGroup(activeGroupId, patch);
  if (!updated) return;
  groups = groups.map((group) => group.id === updated.id ? { ...group, ...updated } : group);
  renderShelf();
  renderSettings();
}

async function loadData() {
  const data = await api.list();
  files = Array.isArray(data.files) ? data.files : [];
  groups = Array.isArray(data.groups) && data.groups.length ? data.groups : groups;
  settings = data.settings && typeof data.settings === 'object'
    ? {
        ...settings,
        ...data.settings,
        shelfDock: data.settings.shelfDock || settings.shelfDock
      }
    : settings;
  if (!groups.some((group) => group.id === activeGroupId)) {
    activeGroupId = groups[0]?.id || '';
  }
  renderShelf();
  renderSettings();
  if (mode === 'manage') renderManage();
}

sensor.addEventListener('mouseenter', () => {
  if (settings.shelfHover) {
    setMode('bar');
    api.setShelfMode('bar');
  }
});
sensor.addEventListener('click', () => {
  setMode('bar');
  api.setShelfMode('bar');
});

shelfStage.addEventListener('mouseenter', () => clearTimeout(collapseTimer));
shelfStage.addEventListener('mouseleave', scheduleCollapse);
document.documentElement.addEventListener('mouseleave', scheduleCollapse);

document.querySelector('[data-action="add"]').addEventListener('click', async () => {
  await api.addViaDialog();
  await loadData();
});
document.querySelector('[data-action="search"]').addEventListener('click', () => openManage(TOPSHELF_GROUP.id, true));
document.querySelector('[data-action="settings"]').addEventListener('click', openSettings);

closeManageButton.addEventListener('click', closeManage);
closeSettingsButton.addEventListener('click', closeSettings);
settingsDoneButton.addEventListener('click', closeSettings);

manageSearchInput.addEventListener('input', () => {
  manageQuery = manageSearchInput.value;
  renderManage();
});

document.querySelectorAll('[data-manage-add]').forEach((button) => {
  button.addEventListener('click', async () => {
    await api.addViaDialog();
    await loadData();
  });
});

changePathButton.addEventListener('click', async () => {
  changePathButton.disabled = true;
  groupPathText.textContent = '正在读取';
  try {
    const updated = await api.chooseGroupPath(activeGroupId);
    if (!updated) return;
    groups = groups.map((group) => group.id === updated.id ? { ...group, ...updated } : group);
    renderSettings();
    renderShelf();
  } finally {
    changePathButton.disabled = false;
  }
});
contentSelect.addEventListener('change', () => updateActiveGroup({ content: contentSelect.value }));
autoOrganizeToggle.addEventListener('change', () => {
  updateActiveGroup({ autoOrganize: autoOrganizeToggle.checked });
});
shelfHoverToggle.addEventListener('change', async () => {
  settings = await api.updateShelfSettings({ shelfHover: shelfHoverToggle.checked });
});
petEnabledToggle.addEventListener('change', () => {
  updatePetSettings({ petEnabled: petEnabledToggle.checked });
});
document.querySelectorAll('[data-drop-action]').forEach((button) => {
  button.addEventListener('click', () => {
    updateActiveGroup({ dropAction: button.dataset.dropAction });
  });
});

api.onShelfMode(setMode);
api.onChanged(() => loadData());
if (api.onShelfDock) {
  api.onShelfDock((dock) => {
    root.dataset.edge = dock.edge || 'top';
  });
}

loadData().catch((error) => {
  console.error('[bucket] failed to load shelf data', error);
});

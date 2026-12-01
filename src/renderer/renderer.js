'use strict';

const api = window.bucket;
const grid = document.getElementById('grid');
const emptyEl = document.getElementById('empty');
const input = document.getElementById('q');
const countEl = document.getElementById('count');
const footEl = document.querySelector('.foot');
const statusEl = document.getElementById('status');

const ICON_PIN =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3h6v2h-1v6l3 3v2H7v-2l3-3V5H9V3zm2 13h2v5h-2v-5z"/></svg>';
const ICON_CHECK =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.3 4.3L19 6.6"/></svg>';

let files = [];
let query = '';
let selection = new Set();
let lastIndex = null;

function esc(value) {
  return String(value).replace(/[&<>"]/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;'
  }[ch]));
}

function highlight(name) {
  if (!query) return esc(name);
  const index = name.toLowerCase().indexOf(query.toLowerCase());
  if (index < 0) return esc(name);
  return (
    esc(name.slice(0, index)) +
    '<mark>' + esc(name.slice(index, index + query.length)) + '</mark>' +
    esc(name.slice(index + query.length))
  );
}

function extensionOf(name) {
  const match = /\.([^.\\/]+)$/.exec(name);
  return match ? match[1].toLowerCase() : '';
}

function thumbHTML(file) {
  const ext = extensionOf(file.name);
  const tag = ext ? '<span class="tag">' + esc(ext) + '</span>' : '';

  switch (file.kind) {
    case 'image':
      if (file.fileUrl) {
        return (
          '<div class="thumb th-image"><img src="' + file.fileUrl +
          '" alt="" loading="lazy" draggable="false">' + tag + '</div>'
        );
      }
      return '<div class="thumb th-plain"><div class="sheet"><i></i><i></i><i></i></div>' + tag + '</div>';
    case 'pdf':
    case 'doc':
    case 'slide':
    case 'other':
      return '<div class="thumb th-doc"><div class="sheet"><i></i><i></i><i></i></div>' + tag + '</div>';
    case 'sheet':
      return '<div class="thumb th-sheet"><div class="gridlines"></div>' + tag + '</div>';
    case 'video':
      return '<div class="thumb th-video"><span class="play"></span>' + tag + '</div>';
    case 'audio':
      return '<div class="thumb th-audio"><span class="play"></span>' + tag + '</div>';
    case 'zip':
      return '<div class="thumb th-zip"><div class="zipbox"><i></i><i></i><i></i></div>' + tag + '</div>';
    case 'folder':
      return '<div class="thumb th-folder"><div class="fold"></div></div>';
    default:
      return '<div class="thumb th-plain"><div class="sheet"><i></i><i></i><i></i></div>' + tag + '</div>';
  }
}

function cardHTML(file) {
  const selected = selection.has(file.id);
  return (
    '<article class="card' + (selected ? ' selected' : '') + '" data-id="' + file.id +
    '" draggable="true" title="' + esc(file.path) + '">' +
    thumbHTML(file) +
    (file.pinned ? '<span class="pin">' + ICON_PIN + '</span>' : '') +
    (selected ? '<span class="check">' + ICON_CHECK + '</span>' : '') +
    '<div class="body"><div class="name">' + highlight(file.name) + '</div>' +
    '<div class="where">' + esc(file.folder) + '</div></div></article>'
  );
}

function filtered() {
  if (!query) return files;
  const q = query.toLowerCase().replace(/\s+/g, '');
  return files.filter((file) =>
    file.name.toLowerCase().replace(/\s+/g, '').includes(q) ||
    (file.py || '').includes(q) ||
    (file.pyf || '').includes(q)
  );
}

function noResultHTML() {
  return (
    '<div class="noresult"><b>没有找到「' + esc(query) + '」</b>' +
    '<span>把这个文件拖进桶里，下次就能搜到</span></div>'
  );
}

function bindImageFallbacks() {
  grid.querySelectorAll('.th-image img').forEach((img) => {
    img.addEventListener('error', () => {
      const thumb = img.parentElement;
      if (!thumb) return;
      thumb.classList.remove('th-image');
      thumb.classList.add('th-plain');
      thumb.innerHTML = '<div class="sheet"><i></i><i></i><i></i></div>';
    }, { once: true });
  });
}

function updateStatus(list) {
  if (selection.size > 1) countEl.textContent = '已选 ' + selection.size + ' 个';
  else if (query) countEl.textContent = list.length + ' 个结果';
  else countEl.textContent = list.length + ' 个文件';

  statusEl.textContent = '';
}

function paintSelection() {
  grid.querySelectorAll('.card').forEach((card) => {
    const on = selection.has(card.dataset.id);
    card.classList.toggle('selected', on);
    const existing = card.querySelector('.check');
    if (on && !existing) {
      const badge = document.createElement('span');
      badge.className = 'check';
      badge.innerHTML = ICON_CHECK;
      card.appendChild(badge);
    } else if (!on && existing) {
      existing.remove();
    }
  });
  updateStatus(filtered());
}

function render() {
  const list = filtered();

  if (!files.length) {
    emptyEl.hidden = false;
    grid.hidden = true;
    grid.innerHTML = '';
    countEl.textContent = '0 个文件';
    statusEl.textContent = '';
    return;
  }

  emptyEl.hidden = true;
  grid.hidden = false;

  if (!list.length) {
    grid.innerHTML = noResultHTML();
  } else {
    grid.innerHTML = list.map(cardHTML).join('');
    bindImageFallbacks();
  }

  updateStatus(list);
}

async function load() {
  if (!api) return;
  const data = await api.list();
  files = Array.isArray(data.files) ? data.files : [];
  const known = new Set(files.map((file) => file.id));
  selection = new Set(Array.from(selection).filter((id) => known.has(id)));
  if (!data.hotkeyOk) {
    footEl.classList.add('warn');
    statusEl.textContent = '热键被占用';
  }
  render();
}

async function addViaDialog() {
  const result = await api.addViaDialog();
  if (result && result.added) await load();
  input.focus();
}

function clearSelection() {
  selection = new Set();
  lastIndex = null;
  paintSelection();
}

/* ---------- pointer & keyboard ---------- */

window.addEventListener('focus', () => {
  input.focus();
});

input.addEventListener('input', () => {
  query = input.value.trim();
  selection.clear();
  lastIndex = null;
  render();
});

grid.addEventListener('click', (event) => {
  const card = event.target.closest('.card');
  if (!card) return;
  const id = card.dataset.id;
  const list = filtered();
  const index = list.findIndex((file) => file.id === id);

  if (event.ctrlKey || event.metaKey) {
    if (selection.has(id)) selection.delete(id);
    else selection.add(id);
    lastIndex = index;
  } else if (event.shiftKey && lastIndex !== null && index >= 0) {
    const from = Math.min(lastIndex, index);
    const to = Math.max(lastIndex, index);
    selection = new Set(list.slice(from, to + 1).map((file) => file.id));
  } else {
    selection = new Set([id]);
    lastIndex = index;
  }
  paintSelection();
});

grid.addEventListener('dblclick', (event) => {
  const card = event.target.closest('.card');
  if (card) api.open(card.dataset.id);
});

grid.addEventListener('contextmenu', (event) => {
  const card = event.target.closest('.card');
  if (!card) return;
  event.preventDefault();
  if (!selection.has(card.dataset.id)) {
    selection = new Set([card.dataset.id]);
    paintSelection();
  }
  api.showMenu(card.dataset.id);
});

grid.addEventListener('dragstart', (event) => {
  const card = event.target.closest('.card');
  if (!card) {
    event.preventDefault();
    return;
  }
  const id = card.dataset.id;
  const ids = selection.has(id) ? Array.from(selection) : [id];
  event.preventDefault();
  api.startDrag(ids);
});

emptyEl.addEventListener('click', (event) => {
  if (event.target.closest('[data-add]')) addViaDialog();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (selection.size) {
      clearSelection();
    } else {
      api.hide();
    }
    return;
  }
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'o') {
    event.preventDefault();
    addViaDialog();
  }
});

/* ---------- dropping files from the OS ---------- */

let dragDepth = 0;

function carriesFiles(event) {
  return !!event.dataTransfer &&
    Array.from(event.dataTransfer.types || []).includes('Files');
}

document.addEventListener('dragenter', (event) => {
  if (!carriesFiles(event)) return;
  dragDepth += 1;
  document.body.classList.add('dropping');
});

document.addEventListener('dragleave', () => {
  dragDepth = Math.max(0, dragDepth - 1);
  if (!dragDepth) document.body.classList.remove('dropping');
});

document.addEventListener('dragover', (event) => {
  if (!carriesFiles(event)) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = 'copy';
});

document.addEventListener('drop', async (event) => {
  if (!carriesFiles(event)) return;
  event.preventDefault();
  dragDepth = 0;
  document.body.classList.remove('dropping');

  const paths = [];
  for (const file of event.dataTransfer.files) {
    const filePath = api.getPathForFile(file);
    if (filePath) paths.push(filePath);
  }
  if (!paths.length) return;

  const result = await api.addPaths(paths);
  if (result && result.added) await load();
});

/* ---------- main-process events ---------- */

if (api) {
  api.onShown(() => {
    query = '';
    selection = new Set();
    lastIndex = null;
    input.value = '';
    load();
    input.focus();
  });

  api.onChanged(() => load());

  api.onHotkeyFailed(() => {
    footEl.classList.add('warn');
    statusEl.textContent = '热键被占用';
  });

  load();
  input.focus();
}

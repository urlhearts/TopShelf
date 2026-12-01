'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { guessKind, pinyinKeys } = require('./library');

const MAX_EVENTS = 5000;
const EVENT_TTL = 180 * 24 * 60 * 60 * 1000;
const DEFAULT_GROUPS = [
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
const DEFAULT_SETTINGS = {
  shelfHover: true,
  shelfDock: { edge: 'top', offset: 0.5 },
  petEnabled: true,
  petBounds: null
};

function defaultGroups() {
  return DEFAULT_GROUPS.map((group) => ({ ...group }));
}

function normalizeDock(value) {
  const edge = value && ['top', 'right', 'bottom', 'left'].includes(value.edge)
    ? value.edge
    : 'top';
  const rawOffset = Number(value && value.offset);
  const offset = Number.isFinite(rawOffset)
    ? Math.min(0.9, Math.max(0.1, rawOffset))
    : 0.5;
  return { edge, offset };
}

function normalizePetBounds(value) {
  if (!value || typeof value !== 'object') return null;
  const x = Number(value.x);
  const y = Number(value.y);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  return { x: Math.round(x), y: Math.round(y) };
}

class Store {
  constructor(file) {
    this.file = file;
    this.state = {
      version: 2,
      files: [],
      events: [],
      groups: defaultGroups(),
      settings: { ...DEFAULT_SETTINGS }
    };
    this.load();
  }

  load() {
    try {
      const raw = fs.readFileSync(this.file, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.files)) {
        const savedGroups = Array.isArray(parsed.groups) ? parsed.groups : [];
        const savedById = new Map(savedGroups.map((group) => [group.id, group]));
        this.state = {
          version: 2,
          files: parsed.files,
          events: Array.isArray(parsed.events) ? parsed.events : [],
          groups: defaultGroups().map((group) => ({
            ...group,
            ...(savedById.get(group.id) || {})
          })),
          settings: {
            shelfHover:
              !parsed.settings || parsed.settings.shelfHover !== false,
            shelfDock: normalizeDock(
              parsed.settings && parsed.settings.shelfDock
            ),
            petEnabled: parsed.settings && parsed.settings.petEnabled !== false,
            petBounds: normalizePetBounds(
              parsed.settings && parsed.settings.petBounds
            )
          }
        };
        if (parsed.version !== 2) this.persist();
      }
      this.prune(false);
    } catch (err) {
      if (err && err.code !== 'ENOENT') this.backupBrokenFile();
    }
  }

  backupBrokenFile() {
    try {
      fs.renameSync(this.file, this.file + '.broken-' + Date.now());
    } catch (_) {
      /* nothing useful to do if the backup fails */
    }
  }

  prune(persist = true) {
    const cutoff = Date.now() - EVENT_TTL;
    const ids = new Set(this.state.files.map((file) => file.id));
    let events = this.state.events.filter(
      (event) => event && event.fileId && ids.has(event.fileId) && event.ts >= cutoff
    );
    if (events.length > MAX_EVENTS) events = events.slice(-MAX_EVENTS);
    this.state.events = events;
    if (persist) this.persist();
  }

  persist() {
    const dir = path.dirname(this.file);
    fs.mkdirSync(dir, { recursive: true });
    const tmp = this.file + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(this.state, null, 2));
    fs.renameSync(tmp, this.file);
  }

  files() {
    return this.state.files;
  }

  events() {
    return this.state.events;
  }

  groups() {
    return this.state.groups.map((group) => ({ ...group }));
  }

  settings() {
    return { ...this.state.settings };
  }

  getGroup(id) {
    return this.state.groups.find((group) => group.id === id) || null;
  }

  updateGroup(id, patch) {
    const group = this.getGroup(id);
    if (!group || !patch || typeof patch !== 'object') return null;
    if (typeof patch.name === 'string' && patch.name.trim()) {
      group.name = patch.name.trim().slice(0, 24);
    }
    if (typeof patch.path === 'string') group.path = patch.path;
    if (['all', 'documents', 'common', 'design', 'pinned'].includes(patch.content)) {
      group.content = patch.content;
    }
    if (['move', 'copy'].includes(patch.dropAction)) {
      group.dropAction = patch.dropAction;
    }
    if (typeof patch.autoOrganize === 'boolean') {
      group.autoOrganize = patch.autoOrganize;
    }
    this.persist();
    return { ...group };
  }

  updateSettings(patch) {
    if (!patch || typeof patch !== 'object') return this.settings();
    if (typeof patch.shelfHover === 'boolean') {
      this.state.settings.shelfHover = patch.shelfHover;
    }
    if (patch.shelfDock) {
      this.state.settings.shelfDock = normalizeDock(patch.shelfDock);
    }
    if (typeof patch.petEnabled === 'boolean') {
      this.state.settings.petEnabled = patch.petEnabled;
    }
    if (patch.petBounds !== undefined) {
      this.state.settings.petBounds = normalizePetBounds(patch.petBounds);
    }
    this.persist();
    return this.settings();
  }

  get(id) {
    return this.state.files.find((file) => file.id === id) || null;
  }

  byIds(ids) {
    const wanted = new Set(ids || []);
    return this.state.files.filter((file) => wanted.has(file.id));
  }

  addFiles(paths, pinyinFn) {
    let added = 0;
    for (const raw of paths || []) {
      if (typeof raw !== 'string' || !raw) continue;
      const abs = path.resolve(raw);
      let stat;
      try {
        stat = fs.statSync(abs);
      } catch (_) {
        continue;
      }
      if (!stat.isFile() && !stat.isDirectory()) continue;
      const key = abs.toLowerCase();
      if (this.state.files.some((file) => file.path.toLowerCase() === key)) continue;

      const name = path.basename(abs);
      const keys = pinyinKeys(name, typeof pinyinFn === 'function' ? pinyinFn : null);
      this.state.files.push({
        id: randomUUID(),
        path: abs,
        name,
        folder: path.basename(path.dirname(abs)) || abs,
        kind: guessKind(name, stat.isDirectory()),
        size: stat.size,
        mtime: stat.mtimeMs,
        pinned: false,
        pinOrder: 0,
        addedAt: Date.now(),
        py: keys.py,
        pyf: keys.pyf
      });
      added += 1;
    }
    if (added) this.persist();
    return added;
  }

  remove(id) {
    const before = this.state.files.length;
    this.state.files = this.state.files.filter((file) => file.id !== id);
    if (this.state.files.length === before) return false;
    this.state.events = this.state.events.filter((event) => event.fileId !== id);
    this.persist();
    return true;
  }

  togglePin(id) {
    const file = this.get(id);
    if (!file) return null;
    if (file.pinned) {
      file.pinned = false;
      file.pinOrder = 0;
    } else {
      const maxOrder = this.state.files.reduce(
        (max, item) => Math.max(max, item.pinned ? item.pinOrder || 0 : 0),
        0
      );
      file.pinned = true;
      file.pinOrder = maxOrder + 1;
    }
    this.persist();
    return file;
  }

  recordEvents(ids, type) {
    const now = Date.now();
    let changed = false;
    for (const id of ids || []) {
      if (!this.get(id)) continue;
      this.state.events.push({ fileId: id, type, ts: now });
      changed = true;
    }
    if (!changed) return;
    this.prune(false);
    this.persist();
  }
}

module.exports = { Store };

'use strict';

const IMAGE_EXT = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp', 'svg', 'ico']);
const DOC_EXT = new Set(['pdf', 'doc', 'docx', 'txt', 'md', 'rtf', 'odt', 'pages']);
const SHEET_EXT = new Set(['xls', 'xlsx', 'csv', 'ods', 'numbers']);
const SLIDE_EXT = new Set(['ppt', 'pptx', 'odp', 'key']);
const VIDEO_EXT = new Set(['mp4', 'mov', 'mkv', 'avi', 'webm', 'm4v']);
const AUDIO_EXT = new Set(['mp3', 'wav', 'flac', 'aac', 'm4a', 'ogg']);
const ZIP_EXT = new Set(['zip', 'rar', '7z', 'tar', 'gz', 'bz2', 'xz']);

const DAY = 24 * 60 * 60 * 1000;
const HALF_LIFE_DAYS = 14;
const NEW_FILE_SCORE = 0.8;
const DRAG_WEIGHT = 3;
const OPEN_WEIGHT = 1;

function extensionOf(name) {
  const m = /\.([^.\\/]+)$/.exec(name);
  return m ? m[1].toLowerCase() : '';
}

function guessKind(name, isDirectory = false) {
  if (isDirectory) return 'folder';
  const ext = extensionOf(name);
  if (IMAGE_EXT.has(ext)) return 'image';
  if (DOC_EXT.has(ext)) return ext === 'pdf' ? 'pdf' : 'doc';
  if (SHEET_EXT.has(ext)) return 'sheet';
  if (SLIDE_EXT.has(ext)) return 'slide';
  if (VIDEO_EXT.has(ext)) return 'video';
  if (AUDIO_EXT.has(ext)) return 'audio';
  if (ZIP_EXT.has(ext)) return 'zip';
  return 'other';
}

function normalize(value) {
  return String(value || '').toLowerCase().replace(/\s+/g, '');
}

function scoreFor(file, events, now = Date.now()) {
  let score = 0;
  let touched = false;
  for (const event of events) {
    if (event.fileId !== file.id) continue;
    touched = true;
    const days = Math.max(0, (now - event.ts) / DAY);
    const weight = event.type === 'drag' ? DRAG_WEIGHT : OPEN_WEIGHT;
    score += weight * Math.pow(0.5, days / HALF_LIFE_DAYS);
  }
  return touched ? score : NEW_FILE_SCORE;
}

function usageSummary(events, now = Date.now()) {
  const summary = new Map();
  for (const event of events) {
    if (!event || !event.fileId) continue;
    const current = summary.get(event.fileId) || {
      score: 0,
      usageCount: 0,
      lastUsedAt: 0
    };
    const days = Math.max(0, (now - event.ts) / DAY);
    const weight = event.type === 'drag' ? DRAG_WEIGHT : OPEN_WEIGHT;
    current.score += weight * Math.pow(0.5, days / HALF_LIFE_DAYS);
    current.usageCount += 1;
    current.lastUsedAt = Math.max(current.lastUsedAt, event.ts);
    summary.set(event.fileId, current);
  }
  return summary;
}

function rankFiles(files, events, now = Date.now()) {
  const usage = usageSummary(events, now);
  return files
    .map((file) => {
      const stats = usage.get(file.id);
      return {
        ...file,
        score: stats ? stats.score : NEW_FILE_SCORE,
        usageCount: stats ? stats.usageCount : 0,
        lastUsedAt: stats ? stats.lastUsedAt : 0
      };
    })
    .sort((a, b) => {
      if (a.pinned && b.pinned) return (a.pinOrder || 0) - (b.pinOrder || 0);
      if (a.pinned) return -1;
      if (b.pinned) return 1;
      if (b.score !== a.score) return b.score - a.score;
      return String(a.name).localeCompare(String(b.name), 'zh');
    });
}

function matches(file, query) {
  const q = normalize(query);
  if (!q) return true;
  return (
    normalize(file.name).includes(q) ||
    (file.py || '').includes(q) ||
    (file.pyf || '').includes(q)
  );
}

function filterFiles(files, query) {
  const q = normalize(query);
  if (!q) return files;
  return files.filter((file) => matches(file, q));
}

function cleanPinyin(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

/**
 * Build the two precomputed pinyin keys used by search.
 * `pinyin` is injected so this module stays dependency-free and testable.
 */
function pinyinKeys(name, pinyinFn) {
  if (typeof pinyinFn !== 'function') return { py: '', pyf: '' };
  const base = String(name).replace(/\.[^.]+$/, '');
  let initials = '';
  let full = '';
  try {
    initials = pinyinFn(base, { pattern: 'first', toneType: 'none', type: 'string' });
    full = pinyinFn(base, { toneType: 'none', type: 'string' });
  } catch (_) {
    return { py: '', pyf: '' };
  }
  return { py: cleanPinyin(initials), pyf: cleanPinyin(full) };
}

module.exports = {
  DAY,
  HALF_LIFE_DAYS,
  NEW_FILE_SCORE,
  DRAG_WEIGHT,
  OPEN_WEIGHT,
  extensionOf,
  guessKind,
  normalize,
  scoreFor,
  usageSummary,
  rankFiles,
  matches,
  filterFiles,
  pinyinKeys
};

'use strict';

const fs = require('node:fs');
const path = require('node:path');

const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build']);
const MAX_FILES = 5000;
const MAX_DEPTH = 12;

async function listNestedFiles(root) {
  const absoluteRoot = path.resolve(root);
  const files = [];

  async function walk(directory, depth) {
    if (depth > MAX_DEPTH || files.length >= MAX_FILES) return;

    let entries;
    try {
      entries = await fs.promises.readdir(directory, { withFileTypes: true });
    } catch (_) {
      return;
    }

    for (const entry of entries) {
      if (files.length >= MAX_FILES) break;
      if (entry.name.startsWith('.') || SKIP_DIRS.has(entry.name)) continue;

      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        await walk(fullPath, depth + 1);
      } else if (entry.isFile()) {
        files.push(fullPath);
      }
    }
  }

  await walk(absoluteRoot, 0);
  return files.sort((a, b) => a.localeCompare(b, 'zh'));
}

module.exports = { listNestedFiles };

'use strict';

const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');

const root = path.resolve(__dirname, '..');
const audioSource = path.join(root, 'vendor', 'companion-engine', 'src', 'audio.ts');
const typingDir = path.join(root, 'vendor', 'companion-engine', 'src', 'assets', 'audio', 'typing');

function audioSourcesPlugin() {
  return {
    name: 'companion-audio-sources',
    setup(build) {
      build.onLoad({ filter: /audio\.ts$/ }, (args) => {
        if (path.resolve(args.path) !== audioSource) return null;

        let source = fs.readFileSync(args.path, 'utf8');
        const slots = fs.readdirSync(typingDir)
          .filter((name) => name.endsWith('.mp3'))
          .map((name) => path.basename(name, '.mp3'))
          .sort();
        const imports = slots.map(
          (slot, index) =>
            `import typingAsset${index} from './assets/audio/typing/${slot}.mp3?url';`
        );
        const entries = slots.map(
          (slot, index) =>
            `  './assets/audio/typing/${slot}.mp3': typingAsset${index},`
        );
        const replacement = [
          ...imports,
          '',
          'const TYPING_SOUND_URLS: Record<string, string> = {',
          ...entries,
          '};'
        ].join('\n');

        source = source.replace(
          /const TYPING_SOUND_URLS = import\.meta\.glob[\s\S]*?\n\}\);/,
          replacement
        );
        source = source.replaceAll('.mp3?url', '.mp3');
        return { contents: source, loader: 'ts' };
      });
    }
  };
}

async function build() {
  const outfile = path.join(root, 'src', 'renderer', 'companion', 'pet-engine.js');
  await esbuild.build({
    entryPoints: [path.join(root, 'src', 'renderer', 'companion', 'pet-engine-entry.ts')],
    outfile,
    bundle: true,
    format: 'iife',
    globalName: 'TopShelfCompanion',
    platform: 'browser',
    target: ['chrome120'],
    charset: 'utf8',
    legalComments: 'eof',
    loader: {
      '.mp3': 'dataurl',
      '.webp': 'dataurl'
    },
    plugins: [audioSourcesPlugin()],
    logLevel: 'info'
  });
  const bytes = fs.statSync(outfile).size;
  console.log(`[pet-engine] built ${path.relative(root, outfile)} (${Math.round(bytes / 1024)} KiB)`);
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

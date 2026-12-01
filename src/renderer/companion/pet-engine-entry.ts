import {
  DesktopCompanionEngine,
  LOGICAL_H,
  LOGICAL_W,
  DEFAULT_TAIL_KEY_IDS
} from '../../../vendor/companion-engine/src/catEngine';
import { BUILTIN_WEB_CATS } from '../../../vendor/companion-engine/website/src/builtinCats';
import { catAudio } from '../../../vendor/companion-engine/src/audio';

const ORANGE_TABBY_CONFIG =
  BUILTIN_WEB_CATS.find((cat) => cat.id === 'orange-tabby') ||
  BUILTIN_WEB_CATS[0];

export {
  DesktopCompanionEngine,
  LOGICAL_H,
  LOGICAL_W,
  DEFAULT_TAIL_KEY_IDS,
  ORANGE_TABBY_CONFIG,
  catAudio
};

// The Windows XD desktop: its styles, the shell, then the apps in registration order (the order of the desktop icons).
// The room loads this module on demand and uses its exports (src/services/desktop-registry.ts).
import './xp.css';
import '../apps/apps.css';
import '../apps/projects/mocks/mocks-verifikat.css';
import '../apps/projects/mocks/mocks-kompi.css';
import './install';
import '../apps/projects';
import '../apps/resume';
import '../apps/about';
import '../apps/contact';
import '../apps/terminal';
import '../apps/minesweeper';
import '../apps/paint';
import '../apps/recycle';
import '../apps/browser';
import '../apps/notepad';
import '../apps/calculator';

import { bmpUrls, ico } from './icons';

export { XP_ICO, XP_WALL } from './icons';

/**
 * What the room's fly-in paints besides the pictures the mounted desktop shows (its wallpaper, icons and taskbar): the
 * Start button (a stylesheet background) and the icons of the window the monitor's picture becomes (the terminal's, a
 * game's).
 */
export const HANDOFF_IMAGES: readonly string[] = [
  ...[ico('startBtn')].filter((u): u is string => !!u),
  ...bmpUrls('cmd'),
  ...bmpUrls('gamepad'),
];
export { api } from './desktop';

// The talkie's mouth: 64x31 pixel-art frames (PNG files, src/assets/talkie). idle is the grin; the others flap while a
// line types.
import aaa from '../../../assets/talkie/aaa.png';
import hmm from '../../../assets/talkie/hmm.png';
import idle from '../../../assets/talkie/idle.png';
import ooo from '../../../assets/talkie/ooo.png';
import thhh from '../../../assets/talkie/thhh.png';
import uhh from '../../../assets/talkie/uhh.png';

export const TALKIE_FRAMES = { idle, aaa, hmm, ooo, thhh, uhh } as const;

export type MouthFrame = keyof typeof TALKIE_FRAMES;

/** The shapes the mouth makes while talking ('aaa' twice: it is the most common one). */
export const SPEAKING: readonly MouthFrame[] = ['aaa', 'ooo', 'thhh', 'uhh', 'aaa', 'hmm'];

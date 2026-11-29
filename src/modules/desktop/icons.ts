// The Windows XP bitmaps (c) Microsoft, from github.com/ShizukuIchi/winXP, github.com/rozniak/xfce-winxp-tc
// (luna.msstyles, msgina, shell icons), github.com/B00merang-Artwork/LinXP, github.com/botoxparty/XP.css (pixel-traced
// caption and scrollbar buttons), github.com/bartekl1/windows-ui-assets (shell32.dll) and github.com/1j01/jspaint
// (mspaint tool box). Each PNG is a file of its own in src/assets/xp/, which the build emits with a hashed name
// (vite.config.ts, xpIcons): the module holds only their URLs, and a picture is downloaded when something first shows it
// (or warms it, warmIcons).
import { AT, FILES } from 'virtual:xp-icons';
import blissUrl from '../../assets/bliss.jpg';

const lookup: Readonly<Partial<Record<string, string>>> = Object.fromEntries(
  Object.entries(FILES).map(([name, hash]) => [name, `${AT}${name}${hash}.png`]),
);

/** A bitmap's URL by a key that may not exist (`ms_n${n}`, `${key}16`). */
export const ico = (key: string): string | undefined => lookup[key];
/** The icon bitmaps' URLs, by name. */
export const XP_ICO: { readonly logo: string } & Readonly<Partial<Record<string, string>>> = {
  ...lookup,
  logo: ico('logo') ?? '',
};
/** The default (Bliss) wallpaper's URL. */
export const XP_WALL: string = blissUrl;

/** The URLs of a key's bitmaps: the 32 px one and its 16 px original (bmp shows both). */
export const bmpUrls = (key: string): string[] => [ico(key), ico(`${key}16`)].filter((u): u is string => !!u);

// decoded pictures stay referenced, so the memory cache keeps them for the page's lifetime
const warm = new Map<string, Promise<void>>();
/**
 * Downloads and decodes pictures before anything shows them: a picture swapped in later (a hover state, a minesweeper
 * cell, a caption button) then appears in the same frame instead of after a round trip. Resolves when all are in (or
 * failed).
 */
export function warmUrls(urls: Iterable<string>): Promise<void> {
  const all: Promise<void>[] = [];
  for (const url of urls) {
    let p = warm.get(url);
    if (!p) {
      const im = new Image();
      im.src = url;
      p = im.decode().catch(() => undefined);
      warm.set(url, p);
    }
    all.push(p);
  }
  return Promise.all(all).then(() => undefined);
}
/** Warms the bitmaps whose keys match. */
export const warmIcons = (match: RegExp): Promise<void> =>
  warmUrls(Object.entries(lookup).flatMap(([k, u]) => (u && match.test(k) ? [u] : [])));

export function svg(body: string, vb = '0 0 32 32'): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" aria-hidden="true" focusable="false">${body}</svg>`;
}
export function svgImage(src: string, cls = '', size = 32, pixel = false): string {
  return `<image${cls ? ` class="${cls}"` : ''} href="${src}" width="${String(size)}" height="${String(size)}"${pixel ? ' style="image-rendering:pixelated"' : ''}/>`;
}

/* A bitmap wrapped in <svg> so every sizing rule still applies. A key with an original 16 px version (key + '16')
   carries both: the 32 px one (class xi32) shows by default, the 16 px one (class xi16) in the 16 px slots listed in
   xp.css. A key with only a 16 px original is used as is. */
export function bmp(key: string, pixel = false): string {
  const big = ico(key);
  const small = ico(`${key}16`);
  if (big)
    return svg(small ? svgImage(big, 'xi32', 32, pixel) + svgImage(small, 'xi16') : svgImage(big, '', 32, pixel));
  return small ? svg(svgImage(small, '', 32, pixel)) : '';
}

/** A two-state bitmap (normal / hot) for buttons drawn by the theme: the hot one (class xh) shows on hover, see xp.css. */
export function bmpHot(key: string): string {
  const n = ico(key);
  if (!n) return '';
  const hot = ico(`${key}Hot`);
  return svg(svgImage(n, 'xn') + (hot ? svgImage(hot, 'xh') : ''));
}

/** The theme's bitmaps: caption buttons, scroll bars, check boxes, tabs, push buttons, the Start button... */
const THEME = /^(cap|sb|cb|combo|menuCheck|tab|prog|tree[PM]|btn|allProg|tp[CE]|startBtn)/;

/** Theme bitmaps reach the stylesheets as custom properties (url()s of their files). */
export function installThemeVars(doc: Document = document): void {
  if (doc.getElementById('xp-ico-css')) return;
  const vars = Object.entries(lookup)
    .filter(([k]) => THEME.test(k))
    .map(([k, v]) => `--xpi-${k}:url("${v ?? ''}")`)
    .join(';');
  const st = doc.createElement('style');
  st.id = 'xp-ico-css';
  st.textContent = `.xp{${vars}}`;
  doc.head.appendChild(st);
}

/**
 * Warms the theme's bitmaps once the desktop is in use: their hover and pressed states swap in on a pointer event, and
 * a picture that is not in yet would blink.
 */
export const warmTheme = (): Promise<void> => warmIcons(THEME);

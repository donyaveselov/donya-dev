// Constants the build puts into the code (vite.config.ts, `define`).

/** md5[:10] of public/room.json: the model is fetched as room.json?v=<this>. */
declare const __ROOM_VERSION__: string;

/** The Windows XP bitmaps' files (vite.config.ts, xpIcons): a bitmap's URL is AT + name + FILES[name] + '.png'. */
declare module 'virtual:xp-icons' {
  export const AT: string;
  export const FILES: Readonly<Record<string, string>>;
}

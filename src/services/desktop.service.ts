// The Windows XD desktop is a module of its own, loaded after the room is up (or at once when someone sits down
// first): the room does not wait for the shell and its apps, which it needs only after a click. Their pictures are files
// of their own, fetched later still (src/modules/room/room.ts, headForDesk).
import { setDesktop } from './desktop-registry';

let loading: Promise<boolean> | null = null;

/** Loads the desktop once; true when it is there (src/services/desktop-registry.ts hands it out). */
export function loadDesktop(): Promise<boolean> {
  loading ??= import('../modules/desktop').then(
    (mod) => {
      setDesktop(mod);
      return true;
    },
    (e: unknown) => {
      console.error(e);
      loading = null; // a failed chunk (a flaky network) may be tried again on the next click
      return false;
    },
  );
  return loading;
}

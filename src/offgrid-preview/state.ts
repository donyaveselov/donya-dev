// The preview's whole state: which view and chat are open, whether the model is in memory, the theme, and the notice
// that answers anything needing the real app.
import { reactive } from 'vue';
import { CHATS, MODEL_NAME, type Chat } from './data';

export type View = 'chat' | 'models' | 'settings';
export type Theme = 'system' | 'light' | 'dark';
export type Engine = 'idle' | 'loading' | 'ready';

export const REPO = 'https://github.com/donyaveselov/offgrid';

/** Why an action needs the desktop app: the line above the link in the notice. */
export const WHY = {
  chat: 'Answers are written by a model running on your own computer, and nothing runs in a browser tab.',
  download: 'Models download to your own computer, and a browser tab has nowhere to keep them.',
  remove: 'Deleting a model frees space on your own computer, and this preview has none to free.',
  files: 'Files and folders live on your own computer, which a browser tab cannot reach.',
} as const;

const THEME_KEY = 'offgrid-preview-theme';

function savedTheme(): Theme {
  try {
    const t = localStorage.getItem(THEME_KEY);
    return t === 'light' || t === 'dark' ? t : 'system';
  } catch {
    return 'system';
  }
}

interface State {
  view: View;
  /** The open chat; null is a new, empty one. */
  activeId: string | null;
  chats: Chat[];
  engine: Engine;
  theme: Theme;
  thinking: boolean;
  maxTokens: number;
  draft: string;
  /** The reason the notice shows, or null when it is closed. */
  notice: string | null;
}

export const state = reactive<State>({
  view: 'chat',
  activeId: 'reverse',
  chats: CHATS,
  engine: 'ready',
  theme: savedTheme(),
  thinking: false,
  maxTokens: 2048,
  draft: '',
  notice: null,
});

export const activeChat = (): Chat | null => state.chats.find((c) => c.id === state.activeId) ?? null;

export function showNotice(reason: string): void {
  state.notice = reason;
}

/** The app sets the native theme; a page sets the color scheme its tokens follow (offgrid.css). */
export function applyTheme(theme: Theme): void {
  state.theme = theme;
  if (theme === 'system') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // private windows and blocked storage: the choice lasts until the page closes
  }
}

let loadTimer: ReturnType<typeof setTimeout> | undefined;

export function useModel(): void {
  clearTimeout(loadTimer);
  state.engine = 'loading';
  // a short warm-up, as the lamp shows it in the app
  loadTimer = setTimeout(() => (state.engine = 'ready'), 700);
}

export function freeModel(): void {
  clearTimeout(loadTimer);
  state.engine = 'idle';
}

let seq = 0;

/**
 * The message joins the chat as in the app, and the run ends the way a failed answer ends: with a note under it and
 * Try again. Nothing is sent anywhere.
 */
export function send(text: string): void {
  const content = text.trim();
  if (!content || state.engine !== 'ready') return;
  let chat = activeChat();
  if (!chat) {
    const line = content.split('\n')[0] ?? content;
    const id = `new-${String(++seq)}`;
    state.chats.unshift({ id, title: line.length > 48 ? `${line.slice(0, 47)}…` : line, messages: [] });
    state.activeId = id;
    // the reactive copy, so the messages below show
    chat = activeChat();
    if (!chat) return;
  }
  chat.messages.push(
    { id: `u${String(++seq)}`, role: 'user', text: content },
    {
      id: `a${String(++seq)}`,
      role: 'assistant',
      text: '',
      error: 'No answer in the web preview. Offgrid writes answers on your own computer.',
      facts: [MODEL_NAME],
    },
  );
  state.draft = '';
  showNotice(WHY.chat);
}

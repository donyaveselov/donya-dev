// The Offgrid preview at donya.dev/offgrid/ (the Offgrid window on the desktop): a light rebuild of the app's interface
// in Vue, with no Markdown parser, highlighter or web fonts, since the host is slow from where many visitors are.
// Anything that needs the real app shows a notice with the link to it. The app: github.com/donyaveselov/offgrid.
import './offgrid.css';

import { createApp } from 'vue';
import App from './App.vue';
import { applyTheme, state } from './state';

applyTheme(state.theme);
createApp(App).mount('#app');

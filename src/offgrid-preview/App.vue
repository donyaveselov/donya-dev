<script setup lang="ts">
import { computed, ref } from 'vue';
import AppIcon from './AppIcon.vue';
import ChatView from './ChatView.vue';
import ModelsView from './ModelsView.vue';
import NoticeDialog from './NoticeDialog.vue';
import SettingsView from './SettingsView.vue';
import { MODEL_NAME } from './data';
import { state, type View } from './state';

const query = ref('');

// the app searches inside messages too
const chats = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return state.chats;
  return state.chats.filter(
    (c) => c.title.toLowerCase().includes(q) || c.messages.some((m) => m.text.toLowerCase().includes(q)),
  );
});

const engineLine = computed(
  () =>
    ({ idle: 'No model in memory', loading: `Loading ${MODEL_NAME}`, ready: `${MODEL_NAME} on this device` })[
      state.engine
    ],
);

function show(view: View): void {
  state.view = view;
}

function open(id: string | null): void {
  state.activeId = id;
  state.view = 'chat';
}
</script>

<template>
  <div class="app">
    <aside class="sidebar">
      <button class="new-chat" type="button" @click="open(null)">
        <AppIcon name="pen" /><span class="label">New chat</span>
      </button>
      <label class="search">
        <AppIcon name="search" :size="14" />
        <input v-model="query" placeholder="Search chats" aria-label="Search chats" />
      </label>
      <nav class="chats" aria-label="Chats">
        <h2 v-if="chats.length">Today</h2>
        <button
          v-for="chat in chats"
          :key="chat.id"
          type="button"
          class="chat-row"
          :title="chat.title"
          :aria-current="state.view === 'chat' && chat.id === state.activeId ? 'page' : undefined"
          @click="open(chat.id)"
        >
          <span class="ellipsis">{{ chat.title }}</span>
        </button>
        <p v-if="query.trim() && !chats.length" class="quiet">No chats mention “{{ query.trim() }}”.</p>
      </nav>
      <div class="sidebar-foot">
        <button
          type="button"
          class="nav-item"
          :aria-current="state.view === 'models' ? 'page' : undefined"
          @click="show('models')"
        >
          <AppIcon name="boxes" /><span class="label">Models</span>
        </button>
        <button
          type="button"
          class="nav-item"
          :aria-current="state.view === 'settings' ? 'page' : undefined"
          @click="show('settings')"
        >
          <AppIcon name="settings" /><span class="label">Settings</span>
        </button>
        <p class="engine-line" :title="engineLine">
          <span class="lamp" :data-phase="state.engine" /><span class="label">{{ engineLine }}</span>
        </p>
      </div>
    </aside>
    <main class="main">
      <ChatView v-if="state.view === 'chat'" />
      <ModelsView v-else-if="state.view === 'models'" />
      <SettingsView v-else />
    </main>
    <NoticeDialog />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, useTemplateRef, watch } from 'vue';
import AppIcon from './AppIcon.vue';
import MessageItem from './MessageItem.vue';
import { MODEL_NAME, STARTERS } from './data';
import { activeChat, send, showNotice, state, useModel, WHY } from './state';

const chat = computed(activeChat);
const scroller = useTemplateRef('scroller');
const area = useTemplateRef('area');
const away = ref(false);

const ready = computed(() => state.engine === 'ready');
const label = computed(() => (state.engine === 'loading' ? `Loading ${MODEL_NAME}` : MODEL_NAME));

function toBottom(): void {
  const el = scroller.value;
  if (el) el.scrollTop = el.scrollHeight;
}

// opening a chat or sending shows the latest message, as in the app
watch(
  () => [state.activeId, chat.value?.messages.length],
  () => void nextTick(toBottom),
  { immediate: true },
);

function onScroll(): void {
  const el = scroller.value;
  if (el) away.value = el.scrollHeight - el.scrollTop - el.clientHeight > 60;
}

function grow(): void {
  const el = area.value;
  if (!el) return;
  el.style.height = 'auto';
  el.style.height = `${String(Math.min(el.scrollHeight, 200))}px`;
  // a scrollbar only once the text is taller than the box can grow
  el.style.overflowY = el.scrollHeight > 200 ? 'auto' : 'hidden';
}

function submit(): void {
  send(state.draft);
  void nextTick(grow);
}

function onKey(e: KeyboardEvent): void {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
    e.preventDefault();
    submit();
  }
}

function start(text: string): void {
  state.draft = text;
  void nextTick(() => {
    grow();
    area.value?.focus();
  });
}
</script>

<template>
  <div class="chat">
    <header class="topbar">
      <button type="button" class="picker" :aria-label="`Model: ${label}`" @click="state.view = 'models'">
        <span class="lamp" :data-phase="state.engine" />
        <template v-if="state.engine === 'idle'">Choose a model</template>
        <template v-else>{{ label }}</template>
        <AppIcon name="down" :size="14" />
      </button>
      <h1 class="ellipsis">{{ chat?.title ?? '' }}</h1>
    </header>

    <div v-if="chat" class="messages-wrap">
      <div ref="scroller" class="messages" tabindex="0" role="region" aria-label="Conversation" @scroll="onScroll">
        <div class="column">
          <MessageItem
            v-for="(message, i) in chat.messages"
            :key="message.id"
            :message="message"
            :last="i === chat.messages.length - 1"
          />
        </div>
      </div>
      <button v-if="away" type="button" class="to-bottom" aria-label="Scroll to the latest message" @click="toBottom">
        <AppIcon name="down" />
      </button>
    </div>

    <div v-else class="welcome">
      <h2>What do you want to work on?</h2>
      <ul v-if="ready" class="starters">
        <li v-for="text in STARTERS" :key="text">
          <button type="button" @click="start(text)">{{ text.trim().replace(/:$/, '') }}</button>
        </li>
      </ul>
      <p v-else-if="state.engine === 'loading'" class="quiet">Loading the model into memory</p>
      <button v-else type="button" class="primary" @click="useModel">Load {{ MODEL_NAME }}</button>
    </div>

    <div class="composer-dock">
      <div class="composer">
        <textarea
          ref="area"
          v-model="state.draft"
          rows="1"
          aria-label="Message"
          :placeholder="ready ? 'Ask anything. It stays on this device.' : 'Load a model to start'"
          @input="grow"
          @keydown="onKey"
        />
        <div class="composer-row">
          <button type="button" class="icon-button" @click="showNotice(WHY.files)">
            <AppIcon name="clip" :size="14" />Attach text
          </button>
          <button
            type="button"
            class="send"
            aria-label="Send"
            :disabled="!ready || !state.draft.trim()"
            @click="submit"
          >
            <AppIcon name="up" :size="18" />
          </button>
        </div>
      </div>
      <p class="quiet">Small models make mistakes. Check anything that matters.</p>
    </div>
  </div>
</template>

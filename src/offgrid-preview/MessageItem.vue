<script setup lang="ts">
import { ref } from 'vue';
import AppIcon from './AppIcon.vue';
import type { Message } from './data';
import { showNotice, state, WHY } from './state';

const { message, last } = defineProps<{ message: Message; last: boolean }>();
const open = ref(false);
const copied = ref<string | null>(null);

function copy(text: string, key: string): void {
  void navigator.clipboard.writeText(text).then(
    () => {
      copied.value = key;
      setTimeout(() => (copied.value = null), 1500);
    },
    () => undefined,
  );
}
</script>

<template>
  <article v-if="message.role === 'user'" class="message user" aria-label="You">
    <div class="bubble">{{ message.text }}</div>
  </article>
  <article v-else class="message assistant" aria-label="Assistant">
    <div v-if="message.thinking" class="thinking">
      <button type="button" :aria-expanded="open" @click="open = !open">
        <AppIcon name="right" :size="14" />Thought it through
      </button>
      <div v-if="open" class="thinking-text">{{ message.thinking }}</div>
    </div>
    <div class="markdown">
      <template v-for="(block, i) in message.blocks ?? []" :key="i">
        <figure v-if="'lang' in block" class="code">
          <figcaption>
            <span>{{ block.lang }}</span>
            <button type="button" class="icon-button" @click="copy(block.text, `code${String(i)}`)">
              <AppIcon name="copy" :size="14" />{{ copied === `code${String(i)}` ? 'Copied' : 'Copy' }}
            </button>
          </figcaption>
          <pre><code v-html="block.html" /></pre>
        </figure>
        <div v-else class="html" v-html="block.html" />
      </template>
    </div>
    <p v-if="message.error" class="notice error">{{ message.error }}</p>
    <footer>
      <button v-if="message.text" type="button" class="icon-button" @click="copy(message.text, 'all')">
        <AppIcon name="copy" :size="14" />{{ copied === 'all' ? 'Copied' : 'Copy' }}
      </button>
      <button
        v-if="last"
        type="button"
        class="icon-button"
        :disabled="state.engine !== 'ready'"
        @click="showNotice(WHY.chat)"
      >
        <AppIcon name="retry" :size="14" />Try again
      </button>
      <span class="facts">{{ (message.facts ?? []).join('  ·  ') }}</span>
    </footer>
  </article>
</template>

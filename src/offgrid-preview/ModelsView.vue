<script setup lang="ts">
import { ref } from 'vue';
import AppIcon from './AppIcon.vue';
import { MODELS } from './data';
import { freeModel, showNotice, state, useModel, WHY } from './state';

/** Delete asks once more, as in the app. */
const confirming = ref<string | null>(null);

function remove(id: string): void {
  if (confirming.value !== id) {
    confirming.value = id;
    return;
  }
  confirming.value = null;
  showNotice(WHY.remove);
}
</script>

<template>
  <div class="page">
    <header>
      <h1>Models</h1>
      <p>Each model is one download that stays on this computer. Bigger models write better and need more memory.</p>
    </header>
    <ul class="models">
      <li v-for="model in MODELS" :key="model.id" class="model">
        <div class="model-main">
          <h2>
            <span v-if="model.ready && state.engine !== 'idle'" class="lamp" :data-phase="state.engine" />
            {{ model.name }}<span class="maker">{{ model.maker }}</span>
          </h2>
          <p>{{ model.summary }}</p>
          <p class="specs">
            <span>{{ model.params }} parameters</span>
            <span>{{ model.size }}</span>
            <span v-if="model.reasoning">can think first</span>
            <span v-if="model.ready && state.engine === 'ready'">In memory now</span>
            <span v-else data-tone="good">Fits. Uses about {{ model.memory }} of memory</span>
          </p>
        </div>
        <div class="model-actions">
          <template v-if="model.ready">
            <button v-if="state.engine === 'idle'" type="button" class="primary" @click="useModel">Use</button>
            <button v-else type="button" class="secondary" @click="freeModel">
              {{ state.engine === 'loading' ? 'Cancel loading' : 'Free the memory' }}
            </button>
            <button
              type="button"
              class="icon-button"
              :data-danger="confirming === model.id || undefined"
              @blur="confirming = null"
              @click="remove(model.id)"
            >
              <AppIcon name="trash" :size="14" />{{ confirming === model.id ? `Delete ${model.size}?` : 'Delete' }}
            </button>
          </template>
          <button v-else type="button" class="secondary" @click="showNotice(WHY.download)">
            <AppIcon name="download" :size="15" />Download
          </button>
        </div>
      </li>
    </ul>
    <button type="button" class="link" @click="showNotice(WHY.files)">Open the models folder</button>
  </div>
</template>

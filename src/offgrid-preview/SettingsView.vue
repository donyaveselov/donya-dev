<script setup lang="ts">
import { applyTheme, state, type Theme } from './state';

const TOKENS = [512, 1024, 2048, 4096, 8192];

function onTheme(e: Event): void {
  applyTheme((e.target as HTMLSelectElement).value as Theme);
}
</script>

<template>
  <div class="page">
    <header><h1>Settings</h1></header>

    <section class="group">
      <h2>Answers</h2>
      <div class="field">
        <div>
          <label for="thinking">Think before answering</label>
          <p id="thinking-hint">Slower and often more accurate. Works with Qwen3 models.</p>
        </div>
        <input
          id="thinking"
          v-model="state.thinking"
          type="checkbox"
          class="switch"
          role="switch"
          aria-describedby="thinking-hint"
        />
      </div>
      <div class="field">
        <div>
          <label for="max">Longest answer</label>
          <p id="max-hint">In tokens. One token is about three quarters of an English word.</p>
        </div>
        <select id="max" v-model.number="state.maxTokens" aria-describedby="max-hint">
          <option v-for="n in TOKENS" :key="n" :value="n">{{ n.toLocaleString('en-US') }}</option>
        </select>
      </div>
    </section>

    <section class="group">
      <h2>Appearance</h2>
      <div class="field">
        <div>
          <label for="theme">Theme</label>
          <p id="theme-hint">Follows your system unless you choose one.</p>
        </div>
        <select id="theme" :value="state.theme" aria-describedby="theme-hint" @change="onTheme">
          <option value="system">System</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>
    </section>
  </div>
</template>

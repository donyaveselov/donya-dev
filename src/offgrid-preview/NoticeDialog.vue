<script setup lang="ts">
import { useTemplateRef, watch } from 'vue';
import { REPO, state } from './state';

const dialog = useTemplateRef('dialog');

// a modal <dialog> brings the focus trap, Esc and the backdrop with it
watch(
  () => state.notice,
  (reason) => {
    const el = dialog.value;
    if (!el) return;
    if (reason && !el.open) el.showModal();
    if (!reason && el.open) el.close();
  },
);

function onClick(e: MouseEvent): void {
  // a click on the backdrop lands on the dialog itself
  if (e.target === dialog.value) state.notice = null;
}
</script>

<template>
  <dialog
    ref="dialog"
    class="notice-dialog"
    aria-labelledby="notice-title"
    @close="state.notice = null"
    @click="onClick"
  >
    <h2 id="notice-title">This is a web preview</h2>
    <p class="why">{{ state.notice }}</p>
    <p>To chat with models, get Offgrid for macOS or Windows from GitHub.</p>
    <div class="row">
      <a class="primary" :href="REPO" target="_blank" rel="noopener">Get Offgrid on GitHub</a>
      <button type="button" class="secondary" autofocus @click="state.notice = null">Close</button>
    </div>
  </dialog>
</template>

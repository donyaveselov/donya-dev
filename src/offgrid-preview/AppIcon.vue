<script setup lang="ts">
import { ICONS, type IconName } from './icons';

const { name, size = 16 } = defineProps<{ name: IconName; size?: number }>();
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    v-html="ICONS[name]"
  />
</template>

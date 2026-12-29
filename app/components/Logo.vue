<script setup lang="ts">
const { withText = false } = defineProps<{ withText?: boolean }>();
</script>

<template>
  <span class="inline-flex items-center gap-2">
    <svg viewBox="5 5 22 22" fill="none" class="size-[22px]" aria-hidden="true">
      <path
        d="M5 7.5A2.5 2.5 0 0 1 7.5 5H12V24.5A2.5 2.5 0 0 1 9.5 27H7.5A2.5 2.5 0 0 1 5 24.5Z"
        fill="var(--color-indigo-300)"
      />
      <path
        d="M20 7.5A2.5 2.5 0 0 1 22.5 5H24.5A2.5 2.5 0 0 1 27 7.5V24.5A2.5 2.5 0 0 1 24.5 27H20Z"
        fill="var(--color-indigo-300)"
      />
      <path
        d="M7.5 5H10.6A2.5 2.5 0 0 1 12.7 6.1L26.6 25.9A2.5 2.5 0 0 1 24.5 27H21.4A2.5 2.5 0 0 1 19.3 25.9L5.4 6.1A2.5 2.5 0 0 1 7.5 5Z"
        fill="var(--color-primary)"
      />
    </svg>
    <span
      v-if="withText"
      class="text-xl font-semibold tracking-[-0.035em] text-fg"
      >Notes</span
    >
  </span>
</template>

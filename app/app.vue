<script setup lang="ts">
import { Archive, Plus, Share2, Trash2 } from "@lucide/vue";
</script>

<template>
  <main class="min-h-screen grid place-content-center p-8">
    <section
      class="w-[520px] max-w-full rounded-2xl border border-line bg-surface p-8 shadow-popover"
    >
      <p class="text-overline text-fg-tertiary">Design tokens</p>
      <h1 class="mt-2 text-title-xl text-fg">React Performance Optimization</h1>
      <p class="mt-2 text-body text-fg-secondary">
        Key techniques: code splitting, memoization and virtualised lists.
      </p>
      <p class="mt-1 text-caption text-fg-tertiary">
        Edited 29 Oct · 142 words
      </p>

      <pre
        class="mt-4 rounded-lg border border-line bg-code px-4 py-3 text-code text-fg"
      >
const Chart = React.lazy(() => import('./Chart'))</pre>

      <div class="mt-6 flex flex-wrap gap-2">
        <Button><Plus data-icon="inline-start" />New note</Button>
        <Button variant="outline">Cancel</Button>
        <Button variant="ghost">Archive</Button>
        <Button variant="destructive">Delete</Button>
      </div>

      <div class="mt-3 flex items-center gap-1">
        <Button variant="ghost" size="icon" aria-label="Archive"><Archive /></Button>
        <Button variant="outline" size="icon" aria-label="Share"><Share2 /></Button>
        <Button variant="ghost" size="icon" aria-label="Delete" aria-pressed="true"><Trash2 /></Button>
      </div>

      <div class="mt-4 flex flex-wrap gap-2 text-label-sm">
        <span class="rounded-md bg-subtle px-2 py-1 text-fg-secondary"
          >Dev</span
        >
        <span class="rounded-md bg-accent-subtle px-2 py-1 text-fg-accent"
          >Active</span
        >
        <span class="rounded-md bg-success-subtle px-2 py-1 text-success"
          >Saved</span
        >
        <span class="rounded-md bg-danger-subtle px-2 py-1 text-danger"
          >Error</span
        >
      </div>
    </section>
  </main>
</template>

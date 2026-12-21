<script setup lang="ts">
interface Note {
  id: number;
  title: string;
  content: string;
  tags: string[];
  createdAt: Date;
}

const props = defineProps<{
  note: Note;
}>();
</script>

<template>
  <div
    class="hover:bg-surface hover:cursor-pointer transition-colors duration-200 rounded-card p-3 grid gap-2"
  >
    <h3 class="text-title-sm text-fg">
      {{ note.title }}
    </h3>
    <p class="text-body-sm text-fg-secondary">
      {{ note.content }}
    </p>
    <div class="flex justify-between items-center">
      <ul class="flex gap-1">
        <li v-for="tag in note.tags" :key="tag">
          <NoteTag>{{ tag }}</NoteTag>
        </li>
      </ul>
      <span class="text-caption text-fg-tertiary">{{
        formatNoteDate(note.createdAt)
      }}</span>
    </div>
  </div>
</template>

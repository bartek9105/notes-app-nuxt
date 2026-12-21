<script setup lang="ts">
import { Archive, Trash2 } from "@lucide/vue";
import { useElementVisibility } from "@vueuse/core";

const notes = [
  {
    id: 1,
    title: "React Performance Optimization",
    content: "React is a JavaScript library for building user interfaces.",
    tags: ["React", "Performance", "Optimization"],
    createdAt: new Date("2020-08-02"),
  },
  {
    id: 2,
    title: "Vue.js Performance Optimization",
    content: "Vue.js is a JavaScript library for building user interfaces.",
    tags: ["Vue.js", "Performance", "Optimization"],
    createdAt: new Date("2020-08-02"),
  },
  {
    id: 3,
    title: "Angular Performance Optimization",
    content: "Angular is a JavaScript library for building user interfaces.",
    tags: ["Angular", "Performance", "Optimization"],
    createdAt: new Date("2020-08-02"),
  },
  {
    id: 4,
    title: "Angular Performance Optimization",
    content: "Angular is a JavaScript library for building user interfaces.",
    tags: ["Angular", "Performance", "Optimization"],
    createdAt: new Date("2020-08-02"),
  },
  {
    id: 5,
    title: "Angular Performance Optimization",
    content: "Angular is a JavaScript library for building user interfaces.",
    tags: ["Angular", "Performance", "Optimization"],
    createdAt: new Date("2020-08-02"),
  },
  {
    id: 6,
    title: "Angular Performance Optimization",
    content: "Angular is a JavaScript library for building user interfaces.",
    tags: ["Angular", "Performance", "Optimization"],
    createdAt: new Date("2020-08-02"),
  },
  {
    id: 7,
    title: "Angular Performance Optimization",
    content: "Angular is a JavaScript library for building user interfaces.",
    tags: ["Angular", "Performance", "Optimization"],
    createdAt: new Date("2020-08-02"),
  },
  {
    id: 1,
    title: "React Performance Optimization",
    content: "React is a JavaScript library for building user interfaces.",
    tags: ["React", "Performance", "Optimization"],
    createdAt: new Date("2020-08-02"),
  },
  {
    id: 2,
    title: "Vue.js Performance Optimization",
    content: "Vue.js is a JavaScript library for building user interfaces.",
    tags: ["Vue.js", "Performance", "Optimization"],
    createdAt: new Date("2020-08-02"),
  },
  {
    id: 3,
    title: "Angular Performance Optimization",
    content: "Angular is a JavaScript library for building user interfaces.",
    tags: ["Angular", "Performance", "Optimization"],
    createdAt: new Date("2020-08-02"),
  },
  {
    id: 4,
    title: "Angular Performance Optimization",
    content: "Angular is a JavaScript library for building user interfaces.",
    tags: ["Angular", "Performance", "Optimization"],
    createdAt: new Date("2020-08-02"),
  },
  {
    id: 5,
    title: "Angular Performance Optimization",
    content: "Angular is a JavaScript library for building user interfaces.",
    tags: ["Angular", "Performance", "Optimization"],
    createdAt: new Date("2020-08-02"),
  },
  {
    id: 6,
    title: "Angular Performance Optimization",
    content: "Angular is a JavaScript library for building user interfaces.",
    tags: ["Angular", "Performance", "Optimization"],
    createdAt: new Date("2020-08-02"),
  },
  {
    id: 7,
    title: "Angular Performance Optimization",
    content: "Angular is a JavaScript library for building user interfaces.",
    tags: ["Angular", "Performance", "Optimization"],
    createdAt: new Date("2020-08-02"),
  },
];

const listEnd = useTemplateRef("listEnd");
const isListEnd = useElementVisibility(listEnd);

const handleRemove = () => {
  console.log("Delete");
};

const handleArchive = () => {
  console.log("Archive");
};
</script>

<template>
  <div>
    <ul class="grid gap-1">
      <li
        v-for="(note, index) in notes"
        :key="note.id"
        class="flex min-w-0 snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-card [scrollbar-width:none] [&::-webkit-scrollbar]:hidden motion-safe:animate-in fade-in slide-in-from-bottom-2 duration-300"
        :style="{
          animationDelay: `${Math.min(index, 8) * 10}ms`,
          animationFillMode: 'backwards',
        }"
      >
        <div class="w-full shrink-0 snap-start mr-2">
          <NoteCard :note="note" />
        </div>

        <div class="flex shrink-0 snap-end gap-2">
          <Button
            variant="destructive"
            class="h-full flex-col gap-2"
            @click="handleRemove"
          >
            <Trash2 aria-hidden="true" />
            Remove
          </Button>
          <Button class="h-full flex-col gap-2" @click="handleArchive">
            <Archive aria-hidden="true" />
            Archive</Button
          >
        </div>
      </li>
    </ul>
    <div ref="listEnd" />
    <div
      aria-hidden="true"
      class="pointer-events-none sticky bottom-0 -mt-18 h-18 bg-linear-to-t from-canvas to-transparent"
      :class="{ 'opacity-0': isListEnd }"
    />
  </div>
</template>

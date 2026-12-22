<script lang="ts" setup>
const FILTERS = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Markdown",
    value: "markdown",
  },
] as const;

type Filter = (typeof FILTERS)[number];

const route = useRoute();
const router = useRouter();

const activeFilter = computed(() => route.query.filter ?? "all");

const assignFilter = (filter: Filter) => {
  router.replace({
    query: {
      ...route.query,
      filter: filter.value,
    },
  });
};
</script>

<template>
  <div
    class="lg:grid lg:grid-cols-[340px_1fr] lg:overflow-y-hidden lg:h-screen p-3"
  >
    <div class="lg:flex lg:min-h-0 lg:flex-col">
      <header
        class="sticky top-0 z-10 grid gap-3 bg-canvas px-4 py-5 lg:static"
      >
        <h1 class="text-title-lg">All notes</h1>
        <ul class="flex gap-2">
          <li v-for="filter in FILTERS" :key="filter.value">
            <Chip
              :model-value="activeFilter === filter.value"
              @update:model-value="assignFilter(filter)"
              >{{ filter.label }}</Chip
            >
          </li>
        </ul>
      </header>
      <div
        class="px-4 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:[scrollbar-width:none]"
      >
        <NoteList />
      </div>
    </div>
    <div class="bg-surface rounded-lg p-3">note details workspace</div>
  </div>
</template>

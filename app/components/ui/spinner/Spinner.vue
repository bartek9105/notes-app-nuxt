<script setup lang="ts">
import type { HTMLAttributes } from "vue";
import { LoaderCircle } from "@lucide/vue";
import { cn } from "cn";

interface Props {
  class?: HTMLAttributes["class"];
}

const props = defineProps<Props>();
</script>

<template>
  <LoaderCircle
    data-slot="spinner"
    role="status"
    aria-label="Loading"
    :class="cn('size-4 animate-spin', props.class)"
  />
</template>

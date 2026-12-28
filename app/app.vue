<script lang="ts" setup>
useHead({
  htmlAttrs: {
    lang: "es",
  },
  titleTemplate: (title) => (title ? `${title} | Notes` : "Notes"),
});
</script>

<template>
  <NuxtPage />
</template>

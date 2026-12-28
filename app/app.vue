<script lang="ts" setup>
useHead({
  htmlAttrs: {
    lang: "en",
  },
  titleTemplate: (title) => (title ? `${title} | Notes` : "Notes"),
});
</script>

<template>
  <NuxtPage />
</template>

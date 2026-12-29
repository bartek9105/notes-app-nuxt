<script lang="ts" setup>
useHead({
  htmlAttrs: {
    lang: "en",
  },
  link: [
    { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
    { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  ],
  titleTemplate: (title) => (title ? `${title} | Notes` : "Notes"),
});
</script>

<template>
  <NuxtPage />
</template>

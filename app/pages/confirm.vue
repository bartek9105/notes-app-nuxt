<script setup lang="ts">
const user = useSupabaseUser();
const redirectInfo = useSupabaseCookieRedirect();
const route = useRoute();

watch(
  user,
  () => {
    if (user.value) {
      const path = redirectInfo.pluck();
      return navigateTo(path || "/notes");
    }
  },
  { immediate: true },
);

let timer: ReturnType<typeof setTimeout> | undefined;

onMounted(() => {
  timer = setTimeout(
    () => navigateTo("/sign-in?error=timeout", { replace: true }),
    10_000,
  );
});
onUnmounted(() => clearTimeout(timer));

if (route.query.error) {
  await navigateTo(
    { path: "/sign-in", query: { error: String(route.query.error) } },
    { replace: true },
  );
}
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-dvh">
    <Logo class="mb-5" />
    <h1 class="text-title-lg mb-2">Signing you in...</h1>
    <p class="text-body text-fg-secondary mb-5">This only takes a moment.</p>
    <Spinner class="size-5" />
  </div>
</template>

<script setup lang="ts">
import GoogleButton from "~/components/ui/button/GoogleButton.vue";

definePageMeta({ middleware: "guest" });
useHead({ title: "Sign in" });

const { signInWithGoogle, isLoading, errorMessage } = useAuth();
</script>

<template>
  <main
    class="flex min-h-dvh flex-col bg-surface lg:grid lg:grid-cols-[2fr_3fr]"
  >
    <div class="px-3 pt-3 pb-8 flex flex-col flex-1 lg:py-9 lg:pl-10">
      <div class="hidden lg:block">
        <Logo with-text />
      </div>
      <div
        class="overflow-hidden rounded-2xl bg-accent-subtle pt-9 flex flex-col items-center lg:hidden"
      >
        <Logo with-text />
        <NuxtImg
          src="/images/login/notes-preview-mobile.webp"
          width="351"
          height="292"
          densities="x1 x2 x3"
          alt=""
          class="w-full max-w-[420px]"
        />
      </div>
      <div
        class="flex flex-1 flex-col items-center justify-center lg:w-[360px] lg:text-start lg:mx-auto py-6 lg:items-start"
      >
        <h1 class="text-title-xl mb-2">Welcome to Notes</h1>
        <p class="text-body text-fg-secondary mb-6">
          Sign in to pick up right where you left off.
        </p>
        <p
          v-if="errorMessage"
          role="alert"
          class="mb-4 w-[327px] rounded-lg bg-danger-subtle px-3 py-2 text-body-sm text-danger-hover"
        >
          {{ errorMessage }}
        </p>
        <GoogleButton
          class="mb-6 w-[327px]"
          :is-loading="isLoading"
          @click="signInWithGoogle"
        />
        <p class="text-body-sm text-fg-tertiary">
          New here? We’ll create your account automatically.
        </p>
      </div>
      <p class="text-center text-caption text-fg-tertiary">
        By continuing, you agree to our Terms and Privacy Policy.
      </p>
    </div>
    <div class="hidden lg:block m-3 overflow-hidden relative">
      <NuxtImg
        src="/images/login/app-preview.webp"
        class="w-full rounded-2xl absolute inset-0 object-cover object-top-left size-full"
        loading="lazy"
        alt=""
      />
    </div>
  </main>
</template>

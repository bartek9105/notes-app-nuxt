<script setup lang="ts">
import type { ButtonProps } from "./Button.vue";

// Button's props are here for types only, so they still fall through to it
interface Props extends /* @vue-ignore */ ButtonProps {
  isLoading?: boolean;
}

defineProps<Props>();
</script>

<template>
  <Button size="lg" variant="outline" :disabled="isLoading">
    <Spinner v-if="isLoading" aria-hidden="true" />
    <svg
      v-else
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
    >
      <path
        d="M8.99996 3.5625C10.3275 3.5625 11.5162 4.02 12.4537 4.9125L15.0225 2.34375C13.4625 0.8925 11.4262 0 8.99996 0C5.48246 0 2.44121 2.0175 0.959961 4.9575L3.95246 7.27875C4.66121 5.145 6.65246 3.5625 8.99996 3.5625Z"
        fill="#EA4335"
      />
      <path
        d="M17.6175 9.20625C17.6175 8.6175 17.5612 8.0475 17.475 7.5H9V10.8825H13.8525C13.635 11.9925 13.005 12.9375 12.06 13.575L14.9588 15.825C16.65 14.2575 17.6175 11.94 17.6175 9.20625Z"
        fill="#4285F4"
      />
      <path
        d="M3.94875 10.7208C3.76875 10.177 3.66375 9.59953 3.66375 8.99953C3.66375 8.39953 3.765 7.82203 3.94875 7.27828L0.95625 4.95703C0.345 6.17203 0 7.54453 0 8.99953C0 10.4545 0.345 11.827 0.96 13.042L3.94875 10.7208Z"
        fill="#FBBC05"
      />
      <path
        d="M8.99981 17.9993C11.4298 17.9993 13.4736 17.2005 14.9586 15.8205L12.0598 13.5705C11.2536 14.1143 10.2148 14.433 8.99981 14.433C6.6523 14.433 4.66105 12.8505 3.94855 10.7168L0.956055 13.038C2.44105 15.9818 5.48231 17.9993 8.99981 17.9993Z"
        fill="#34A853"
      />
    </svg>
    Continue with Google
  </Button>
</template>

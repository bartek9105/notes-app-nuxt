import { provideSSRWidth } from "@vueuse/core";

// Gives responsive shadcn-vue components a width during server rendering,
// so they don't mismatch (hydration errors) on mobile.
export default defineNuxtPlugin((nuxtApp) => {
  provideSSRWidth(1024, nuxtApp.vueApp);
});

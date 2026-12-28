import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  routeRules: {
    "/": { redirect: "/notes" },
  },
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["shadcn-nuxt", "@nuxtjs/supabase", "@nuxt/image"],
  css: ["~/assets/css/tailwind.css"],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: [
        // shadcn-vue components import { cn } from "cn". Send that exact import
        // to our configured helper, which knows the design-token classes.
        // "cn/config" and other subpaths still resolve to the package.
        {
          find: /^cn$/,
          replacement: fileURLToPath(
            new URL("./app/lib/utils.ts", import.meta.url),
          ),
        },
      ],
    },
  },
  shadcn: {
    // No prefix: components are used as <Button>, <Dialog>, …
    prefix: "",
    // Resolves to app/components/ui in the Nuxt 4 layout
    componentDir: "@/components/ui",
  },
  supabase: {
    redirectOptions: {
      login: "/sign-in",
      callback: "/confirm",
      include: ["/notes(/*)?"],
      saveRedirectToCookie: true,
    },
  },
});

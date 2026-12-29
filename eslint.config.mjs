// The Nuxt module writes the base rules to .nuxt/eslint.config.mjs
import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt(
  {
    files: ["**/*.vue"],
    rules: {
      // Optional props are already marked with "?" in TypeScript
      "vue/require-default-prop": "off",
    },
  },
  {
    files: ["app/components/Logo.vue"],
    rules: {
      "vue/multi-word-component-names": "off",
    },
  },
);

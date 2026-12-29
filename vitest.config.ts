import { defineVitestConfig } from "@nuxt/test-utils/config";

export default defineVitestConfig({
  test: {
    // Runs each test file inside a real Nuxt app, so auto-imports, routing and
    // useRoute() work.
    environment: "nuxt",
    environmentOptions: {
      nuxt: {
        domEnvironment: "happy-dom",
        overrides: {
          runtimeConfig: {
            public: {
              // Fake values, so tests never reach a real Supabase project
              supabase: { url: "http://supabase.test", key: "test-key" },
            },
          },
        },
      },
    },
    include: ["app/**/*.test.ts"],
    setupFiles: ["./test/setup.ts"],
    // Mocks start fresh in every test
    mockReset: true,
  },
});

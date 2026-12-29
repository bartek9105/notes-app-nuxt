import { beforeEach, expect, test, vi } from "vitest";
import guest from "./guest";
import { mockNuxtImport } from "@nuxt/test-utils/runtime";

const { navigateTo } = vi.hoisted(() => ({ navigateTo: vi.fn() }));
mockNuxtImport("navigateTo", () => navigateTo);

type Session = ReturnType<typeof useSupabaseSession>["value"];

beforeEach(() => {
  useSupabaseSession().value = null;
});
test("sends signed-in users to /notes", async () => {
  useSupabaseSession().value = { access_token: "token" } as Session;

  const route = useRoute();
  await guest(route, route);

  expect(navigateTo).toHaveBeenCalledWith("/notes");
});

test("lets signed-out stay on the page", async () => {
  const route = useRoute();
  await guest(route, route);

  expect(navigateTo).not.toHaveBeenCalled();
});

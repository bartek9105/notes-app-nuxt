import { mockNuxtImport, renderSuspended } from "@nuxt/test-utils/runtime";
import Confirm from "./confirm.vue";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

const { navigateTo } = vi.hoisted(() => ({ navigateTo: vi.fn() }));
mockNuxtImport("navigateTo", () => navigateTo);

beforeEach(() => {
  useSupabaseUser().value = null;
});

afterEach(() => {
  vi.useRealTimers();
});

type User = ReturnType<typeof useSupabaseUser>["value"];
test("returns to the page they first wanted", async () => {
  useSupabaseCookieRedirect().path.value = "/notes/123";
  await renderSuspended(Confirm, { route: "/confirm" });

  useSupabaseUser().value = { sub: "user-1" } as User;

  await vi.waitFor(() => expect(navigateTo).toHaveBeenCalledWith("/notes/123"));
});

test("returns to sign in page on the cancelled sign in", async () => {
  await renderSuspended(Confirm, { route: "/confirm?error=access_denied" });

  expect(navigateTo).toHaveBeenCalledWith(
    {
      path: "/sign-in",
      query: { error: "access_denied" },
    },
    { replace: true },
  );
});

test("navigates to sign in page on timeout", async () => {
  // Changing the page needs a real setTimeout, so do it before faking timers.
  await useRouter().push("/confirm");
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });

  await renderSuspended(Confirm, { route: "/confirm" });

  vi.advanceTimersByTime(9_999);
  expect(navigateTo).not.toHaveBeenCalled();

  vi.advanceTimersByTime(1);
  expect(navigateTo).toHaveBeenCalledWith("/sign-in?error=timeout", {
    replace: true,
  });
});

import { expect, test, vi } from "vitest";
import SignIn from "./sign-in.vue";
import { mockNuxtImport, renderSuspended } from "@nuxt/test-utils/runtime";
import userEvent from "@testing-library/user-event";
import { screen } from "@testing-library/vue";

const { signInWithOAuth } = vi.hoisted(() => ({ signInWithOAuth: vi.fn() }));
mockNuxtImport(
  "useSupabaseClient",
  () => () => ({ auth: { signInWithOAuth } }) as never,
);

test("shows a message when the user cancelled at Google", async () => {
  await renderSuspended(SignIn, { route: "/sign-in?error=access_denied" });

  expect(screen.getByRole("alert").textContent).toContain(
    "Sign-in was cancelled",
  );
});

test("it disables button after clicking", async () => {
  signInWithOAuth.mockResolvedValue({ error: null });
  const user = userEvent.setup();
  await renderSuspended(SignIn, { route: "/sign-in" });

  const button = screen.getByRole("button", { name: /google/i });
  await user.click(button);

  expect(button).toBeDisabled();
});

test("shows a message and re-enables the button when sign-in can't start", async () => {
  signInWithOAuth.mockResolvedValue({ error: new Error("failed") });
  await renderSuspended(SignIn, { route: "/sign-in" });

  const user = userEvent.setup();
  const button = screen.getByRole("button", { name: /google/i });
  await user.click(button);

  const alert = await screen.findByRole("alert");

  expect(alert).toHaveTextContent("We couldn’t sign you in");
  expect(button).toBeEnabled();
});

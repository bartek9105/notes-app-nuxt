// Adds matchers such as toBeDisabled() and toBeInTheDocument()
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/vue";
import { afterEach } from "vitest";

// Remove rendered pages, so one test can't see another's elements
afterEach(() => {
  cleanup();
});

import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    setupFiles: ["./tests/setup.ts"],
    fakeTimers: {
      enabled: true,
    },
    include:
      process.env.TEST_ENV === "e2e"
        ? ["tests/e2e/**/*.test.{ts,js}"]
        : ["tests/unit/**/*.test.{ts,js}", "tests/integration/**/*.test.{ts,js}"],
    exclude: ["tests/e2e/**"],
  },
});
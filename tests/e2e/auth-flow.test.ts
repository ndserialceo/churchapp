"use strict";

import { test, expect, beforeEach, afterAll } from "playwright/test";

const baseURL = process.env.BASE_URL || "http://localhost:3000";

test.describe("Complete authentication flow", () => {
  test("should register a new church and activate license", async ({
    page,
  }) => {
    // Step 1: Visit landing page
    await page.goto(baseURL);
    await expect(page.locator("h1")).toContainText("Church Management");

    // Step 2: Register a license
    await page.goto("/register/license");
    await page.locator('input[name="name"]').fill("Test Church");
    await page.locator('input[name="subdomain"]').fill("test-church");
    await page.locator('input[name="email"]').fill("admin@test-church.com");
    await page.locator('input[name="password"]').fill("SecurePass123!");
    await page.locator('input[name="confirmPassword"]').fill("SecurePass123!");

    await page.locator("button[type=\"submit\"]").click();

    // Step 3: Verify redirect to dashboard
    await expect(page.locator("h1")).toContainText("Sign In");
  });
});
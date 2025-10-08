import { test } from "@playwright/test";

// change this to a `file://` URL to test locally
const url =
  "https://htmlpreview.github.io/?https://raw.githubusercontent.com/Jak-Ch-ll/playwright-span-slot-issue/refs/heads/main/index.html";

test("This works", async ({ page }) => {
  await page.goto(url);

  await page.getByRole("button", { name: "This works" }).click();
});

test("This does not work", async ({ page }) => {
  await page.goto(url);

  await page.getByRole("button", { name: "This does not work" }).click();
});

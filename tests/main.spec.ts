import { test } from "@playwright/test";
import { writeFileSync } from "fs";

test.setTimeout(120_000);

// HTMLCATS pages to review
let pages = [
  "https://htmlcats.com/",
  "https://htmlcats.com/terms",
  "https://htmlcats.com/privacy",
];

// Device viewports to simulate
let devices = [
  { name: "desktop", width: 1920, height: 1080 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 375, height: 812 },
];

test("capture screenshots on various devices", async ({ page }) => {
  for (const [pageIndex, url] of pages.entries()) {
    await page.goto(url, { timeout: 60000 });
    await page.waitForLoadState();

    for (const device of devices) {
      await page.setViewportSize({
        width: device.width,
        height: device.height,
      });

      // Generate a clean filename from the URL
      const pageName = url.split("/").filter(Boolean).pop() || "home";

      await page.screenshot({
        path: `screenshots/${pageName}_${device.name}_${device.width}x${device.height}.png`,
        fullPage: true,
      });
    }
  }
});

test("extract text from pages", async ({ page }) => {
  for (const url of pages) {
    await page.goto(url, { timeout: 60000 });
    await page.waitForLoadState();

    const textContent = await page.locator("body").innerText();

    // Generate filename from URL
    const pageName = url.split("/").filter(Boolean).pop() || "home";
    const fileName = pageName + ".txt";

    writeFileSync("screenshots/" + fileName, textContent, "utf8");
  }
});

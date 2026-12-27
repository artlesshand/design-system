const { test: base, expect } = require("@playwright/test");
const test = base.extend({
  page: async ({ page }, use, info) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.stack || error.message));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.status() + " " + r.url());
    });
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await use(page);
    if (errors.length)
      await info.attach("Browser errors", {
        body: errors.join("\n"),
        contentType: "text/plain",
      });
    expect(errors, "Browser, asset and console errors").toEqual([]);
  },
});
async function open(page, view) {
  await page.goto("/components.html?view=" + view);
  const frame = page.frameLocator("#frame");
  await expect(frame.locator('[data-preview="' + view + '"]')).toBeVisible();
  return frame;
}
async function choose(page, view) {
  const browse = page.locator("#browse");
  if (await browse.isVisible()) await browse.click();
  await page.locator('[data-view="' + view + '"]').click();
  await expect(
    page.frameLocator("#frame").locator('[data-preview="' + view + '"]'),
  ).toBeVisible();
}
async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      document
        .getAnimations()
        .filter((a) => a.effect.getComputedTiming().iterations !== Infinity)
        .map((a) => a.finished.catch(() => {})),
    );
  });
}
module.exports = { test, expect, open, choose, settle };

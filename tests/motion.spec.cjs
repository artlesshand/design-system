const { test, expect, open, choose, settle } = require("./fixtures.cjs");

// Inspect the frames in the same task as activation. A busy runner may have
// already drawn the last frame by the time a second browser call arrives.
async function activate(button, selector) {
  return button.evaluate((trigger, selector) => {
    trigger.click();
    const target = document.querySelector(selector);
    return target.getAnimations().map((animation) => {
      const effect = animation.effect;
      return {
        duration: effect.getTiming().duration,
        frames: effect.getKeyframes().map(({ transform }) => transform),
      };
    });
  }, selector);
}
test("motion · buttons respond inside the target and release at the selected speed", async ({
  page,
  isMobile,
}, info) => {
  const f = await open(page, "forms");
  const slow = page.locator("#slow-preview");
  const action = f.locator("#ah-contact-submit");

  if (!isMobile) {
    await action.hover();
    const before = await action.boundingBox();
    await expect(action).toHaveCSS("padding-top", "12px");
    await page.mouse.down();
    await expect(action).toHaveCSS("padding-top", "16px");
    expect(await action.boundingBox()).toEqual(before);
    await page.mouse.move(1, 1);
    await page.mouse.up();
    await expect(action).toHaveCSS("padding-top", "14px");
  }
  await (isMobile ? slow.tap() : slow.click());
  await expect(slow).toHaveAttribute("aria-pressed", "true");
  await expect(action).toHaveCSS("transition-duration", /0\.56s/);
  await choose(page, "navigation");
  const frame = page
    .frames()
    .find((frame) => frame.url().includes("library.html"));
  await settle(frame);
  const mark = f.locator("#ah-navigation .ah-subnav .ah-selection");
  await expect(mark).toHaveCount(1);
  const move = await activate(
    f.locator("[data-filter=Product]"),
    "#ah-navigation .ah-subnav .ah-selection",
  );
  expect(move[0].duration).toBe(560);
  expect(move[0].frames[0]).toMatch(/^translateX\(-/);
  const results = await activate(f.locator("[data-filter=All]"), "#ah-results");
  expect(results[0].duration).toBe(560);
  await settle(frame);
  await expect(f.locator("[data-filter=All] .ah-selection")).toBeVisible();
  const next = await activate(f.locator("#ah-next"), "#ah-results");
  expect(next[0]).toEqual({
    duration: 560,
    frames: ["translateX(12px)", "none"],
  });
  await settle(frame);
  await expect(
    f.locator("#ah-page-numbers [aria-current] .ah-selection"),
  ).toHaveCount(1);
  await info.attach("Preview toolbar and pagination", {
    body: await page.screenshot(),
    contentType: "image/png",
  });
  await slow.click();
  const back = await activate(f.locator("#ah-prev"), "#ah-results");
  expect(back[0]).toEqual({
    duration: 140,
    frames: ["translateX(-12px)", "none"],
  });
});
test("motion · mobile panels, feedback, forms and FLS share the preview clock", async ({
  page,
}) => {
  const f = await open(page, "mobile");
  const slow = page.locator("#slow-preview");
  await slow.click();
  const saved = await activate(f.locator('[data-tool="Saved"]'), "#ah-drafts");
  expect(saved[0]).toEqual({
    duration: 560,
    frames: ["translateX(12px)", "none"],
  });
  await choose(page, "motion");
  const answer = await activate(
    f.locator("[data-feedback=error]"),
    "#proof-feedback",
  );
  expect(answer).toContainEqual({
    duration: 560,
    frames: ["translateY(6px)", "none"],
  });
  const entry = await activate(f.locator("#ah-replay"), "#ah-motion-piece img");
  expect(entry[0].duration).toBe(720);
  await choose(page, "fields");
  const switchTime = await f
    .locator(".ah-switch")
    .first()
    .evaluate((n) => getComputedStyle(n, "::after").transitionDuration);
  expect(switchTime).toContain("0.56s");
  const check = f.locator("#ah-mixed");
  expect(
    await check.evaluate(
      (n) => getComputedStyle(n, "::after").transitionDuration,
    ),
  ).toContain("0.56s");
  await choose(page, "fls");
  const edge = f.locator(".fls-action").first();
  expect(
    await edge.evaluate(
      (n) => getComputedStyle(n, "::after").transitionDuration,
    ),
  ).toBe("0.96s");
  await choose(page, "structure");
  const summary = f.locator("#ah-structure summary").last();
  const opening = await activate(summary, "#ah-structure details:last-of-type");
  expect(opening[0].duration).toBe(560);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(slow).toBeHidden();
  await expect(summary.locator(".ah-icon")).toHaveCSS(
    "transition-duration",
    "0s",
  );
  expect(await activate(summary, "#ah-structure details:last-of-type")).toEqual(
    [],
  );
  await choose(page, "navigation");
  expect(await activate(f.locator("#ah-next"), "#ah-results")).toEqual([]);
  await expect(f.locator("#ah-page-label")).toHaveText("Page 2 of 2");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(slow).toHaveAttribute("aria-pressed", "false");
  await expect(slow).toBeVisible();
});

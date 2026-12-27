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
    await expect(action).toHaveCSS("padding-top", "14px");
    expect(
      await action.evaluate(
        (n) => getComputedStyle(n, "::before").animationName,
      ),
    ).toBe("ah-face");
    await page.mouse.down();
    await expect(action).toHaveCSS("padding-top", "16px");
    expect(await action.boundingBox()).toEqual(before);
    await page.mouse.move(1, 1);
    await page.mouse.up();
    await expect(action).toHaveCSS("padding-top", "14px");
  }
  await (isMobile ? slow.tap() : slow.click());
  await expect(slow).toHaveAttribute("aria-pressed", "true");
  await expect(action).toHaveCSS("transition-duration", /0\.72s/);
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
  expect(move[0].duration).toBe(720);
  expect(move[0].frames[0]).toMatch(/^translateX\(-/);
  const results = await activate(f.locator("[data-filter=All]"), "#ah-results");
  expect(results[0].duration).toBe(720);
  await settle(frame);
  await expect(f.locator("[data-filter=All] .ah-selection")).toBeVisible();
  const next = await activate(f.locator("#ah-next"), "#ah-results");
  expect(next[0]).toEqual({
    duration: 720,
    frames: [isMobile ? "translateX(16px)" : "translateX(24px)", "none"],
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
    duration: 180,
    frames: [isMobile ? "translateX(-16px)" : "translateX(-24px)", "none"],
  });
});
test("motion · mobile panels, feedback, forms and FLS share the preview clock", async ({
  page,
  isMobile,
}) => {
  const f = await open(page, "mobile");
  const slow = page.locator("#slow-preview");
  await slow.click();
  const saved = await activate(f.locator('[data-tool="Saved"]'), "#ah-drafts");
  expect(saved[0]).toEqual({
    duration: 720,
    frames: [isMobile ? "translateX(16px)" : "translateX(24px)", "none"],
  });
  await choose(page, "motion");
  const answer = await activate(
    f.locator("[data-feedback=error]"),
    "#proof-feedback",
  );
  expect(answer).toContainEqual({
    duration: 720,
    frames: ["translateY(10px)", "none"],
  });
  const marks = f.locator("#ah-motion .ah-selection");
  await expect(marks).toHaveCount(1);
  await expect(f.locator("[data-feedback=error] .ah-selection")).toBeVisible();
  await f.locator("[data-feedback=success]").click();
  await expect(marks).toHaveCount(1);
  await expect(
    f.locator("[data-feedback=success] .ah-selection"),
  ).toBeVisible();
  const entry = await activate(f.locator("#ah-replay"), "#ah-motion-piece img");
  expect(entry[0].duration).toBe(880);
  await choose(page, "fields");
  const switchTime = await f
    .locator(".ah-switch")
    .first()
    .evaluate((n) => getComputedStyle(n, "::after").transitionDuration);
  expect(switchTime).toContain("0.72s");
  const check = f.locator("#ah-mixed");
  expect(
    await check.evaluate(
      (n) => getComputedStyle(n, "::after").transitionDuration,
    ),
  ).toContain("0.72s");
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
  expect(opening[0].duration).toBe(720);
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

// A duration alone cannot catch an easing curve that finishes almost
// immediately. Seek the real animation so this test is independent of FPS.
test("normal speed · results respond on the first frame and keep moving through 100ms", async ({
  page,
  isMobile,
}) => {
  const f = await open(page, "navigation");
  const samples = await f
    .locator("[data-filter=Product]")
    .evaluate((button) => {
      button.click();
      const results = document.querySelector("#ah-results");
      const animation = results.getAnimations()[0];
      animation.pause();
      const offsets = [0, 60, 100, 150, 180].map((time) => {
        animation.currentTime = time;
        return new DOMMatrixReadOnly(getComputedStyle(results).transform).m41;
      });
      animation.finish();
      return {
        offsets,
        selected: button.getAttribute("aria-pressed"),
        updated: results.textContent.includes("Fractured Light Studios"),
      };
    });
  expect(samples.selected).toBe("true");
  expect(samples.updated).toBe(true);
  const [start, at60, at100, at150, end] = samples.offsets;
  expect(start).toBeCloseTo(isMobile ? 16 : 24, 1);
  expect(at60 / start).toBeGreaterThan(0.25);
  expect(at60 / start).toBeLessThan(0.45);
  expect(at100).toBeGreaterThan(1.5);
  expect(at100).toBeLessThan(at60);
  expect(at150).toBeLessThan(at100);
  expect(at150).toBeGreaterThanOrEqual(0);
  expect(end).toBeCloseTo(0, 1);
});

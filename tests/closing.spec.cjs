const { test, expect, settle } = require("./fixtures.cjs");

test("FLS illustrated close keeps one reading order and a complete figure", async ({
  page,
  isMobile,
  browserName,
}) => {
  await page.goto("/guide.html#fls-closing");
  const section = page.locator("#fls-closing");
  const action = section.getByRole("link");
  const art = section.locator("img");
  await expect(section).toBeVisible();
  await art.evaluate((el) => el.decode());
  await settle(page);
  await expect(section).toHaveCSS("background-color", "rgb(4, 50, 255)");
  await expect(section).toHaveCSS("color", "rgb(255, 255, 255)");
  for (const width of isMobile ? [320, 390, 767] : [768, 1352, 1440]) {
    await page.setViewportSize({ width, height: 950 });
    const [field, title, copy, link, image] = await Promise.all(
      [
        section,
        section.getByRole("heading"),
        section.locator(".fls-closing__intro"),
        action,
        art,
      ].map((el) => el.boundingBox()),
    );
    expect(field.width).toBe(width);
    expect(title.x).toBeCloseTo(width * (width >= 768 ? 0.08 : 0.06), 0);
    expect(link.x).toBeCloseTo(title.x);
    expect(copy.x).toBeCloseTo(title.x);
    expect(image.width / image.height).toBeCloseTo(1.5);
    expect(image.y + image.height).toBeLessThan(field.y + field.height);
    if (width >= 768) {
      expect(image.x).toBeGreaterThanOrEqual(title.x + title.width - 1);
      expect(image.width / width).toBeCloseTo(0.38);
      expect(copy.width).toBeLessThan(title.width);
      if (width === 1352) expect(Math.abs(field.height - 518)).toBeLessThan(10);
    } else expect(image.y).toBeGreaterThan(link.y + link.height);
  }
  if (!isMobile) {
    await action.hover();
    await expect(action).toHaveCSS("--face", "#111");
    await page.mouse.move(0, 0);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await section.getByRole("heading").evaluate((h) => {
    h.tabIndex = -1;
    h.focus();
  });
  await page.keyboard.press(
    browserName === "webkit" && process.platform === "darwin"
      ? "Alt+Tab"
      : "Tab",
  );
  await expect(action).toBeFocused();
  await expect(action).toHaveCSS("outline-color", "rgb(255, 255, 255)");
  await expect(action).toHaveCSS("--offset", "3px");
  await expect(action).toHaveCSS("transition-duration", /^0s(, 0s)*$/);
  await section
    .getByRole("heading")
    .evaluate(
      (h) =>
        (h.textContent =
          "AnExtraordinarilyLongProjectNameWithoutSpaces and a much longer question about your next project?"),
    );
  expect(await section.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
    true,
  );
  await page.keyboard.press("Enter");
  await expect(page.locator("#illustrations")).toBeVisible();
});

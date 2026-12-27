const { test, expect, open, choose, settle } = require("./fixtures.cjs");
const views = Object.keys(require("../docs/ai/manifest.json").views);

test("05 · disabled snippets and the six FLS examples agree", async ({
  page,
}) => {
  const f = await open(page, "fls");
  const modes = f.locator(".studio-tabs"),
    actions = f.locator(".studio-ground button");
  await expect(actions).toHaveCount(6);
  await f.locator(".studio-current").click();
  await expect(f.locator(".fls-action--nav")).toHaveAttribute(
    "aria-current",
    "page",
  );
  for (const state of ["Hover", "Focus", "Pressed", "Disabled", "Live"]) {
    await modes.getByText(state, { exact: true }).click();
    if (state === "Disabled") {
      await expect(f.locator(".studio-ground button:disabled")).toHaveCount(6);
      for (const toggle of await f.locator(".studio-code").all())
        await toggle.click();
      const code = f.locator(".studio-item code");
      await expect(code).toHaveCount(6);
      for (const item of await code.all()) {
        await expect(item).toBeVisible();
        const value = await item.textContent();
        expect(value).not.toContain("href=");
        if (value.startsWith("<a "))
          expect(value).toContain('aria-disabled="true"');
        else expect(value).toContain(" disabled");
      }
    } else if (state === "Live") {
      await expect(
        f.locator(".studio-item code").filter({ hasText: "href=" }),
      ).toHaveCount(5);
      await expect(f.locator(".studio-ground button:enabled")).toHaveCount(6);
    } else {
      await expect(
        f.locator('[data-preview-state="' + state.toLowerCase() + '"]'),
      ).toHaveCount(6);
      if (state === "Focus")
        for (const b of await actions.all())
          await expect(b).toHaveCSS("outline-width", "3px");
    }
  }
});

// Compare actual colours over the entire transition, including the first frame.
// Keep a separate endpoint check for engines that complete motion in one frame.
test("06 · labels remain readable during button inversions", async ({
  page,
  isMobile,
  colorScheme,
}) => {
  await page.goto("/library.html?view=fls");
  await page.evaluate(() => {
    window.sampleColours = (selector) => {
      const nodes = [...document.querySelectorAll(selector)];
      const luminance = (rgb) =>
        rgb
          .match(/[\d.]+/g)
          .slice(0, 3)
          .map(Number)
          .reduce((sum, x, i) => {
            const c = x / 255;
            return (
              sum +
              [0.2126, 0.7152, 0.0722][i] *
                (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
            );
          }, 0);
      window.readings = nodes.map((n) => ({
        name: n.innerText,
        min: Infinity,
      }));
      function frame() {
        nodes.forEach((node, i) => {
          const fg = luminance(getComputedStyle(node).color);
          const bg = luminance(
            getComputedStyle(
              node,
              node.classList.contains("fls-action") ? "::before" : null,
            ).backgroundColor,
          );
          const ratio = (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
          window.readings[i].min = Math.min(window.readings[i].min, ratio);
        });
        window.sampler = requestAnimationFrame(frame);
      }
      frame();
    };
  });
  const check = async () => {
    const results = await page.evaluate(() => {
      cancelAnimationFrame(window.sampler);
      return window.readings;
    });
    expect(results.length).toBeGreaterThan(0);
    for (const r of results) expect(r.min, r.name).toBeGreaterThanOrEqual(4.5);
  };
  await page.evaluate(() => window.sampleColours(".studio-ground .fls-action"));
  for (const mode of ["Hover", "Live", "Focus", "Pressed", "Live"]) {
    await page.locator(".studio-tabs").getByText(mode, { exact: true }).click();
    await settle(page);
  }
  if (!isMobile)
    for (const btn of await page.locator(".studio-ground button").all()) {
      await btn.hover();
      await settle(page);
      await expect(btn).toHaveCSS("translate", /^-?0(px)? -2px/);
    }
  await check();
  await page.locator("#preview-select").selectOption("components");
  await settle(page);
  await page.evaluate(() =>
    window.sampleColours("#ah-components .ah-button:not(:disabled)"),
  );
  for (const btn of await page
    .locator("#ah-components .ah-button:not(:disabled)")
    .all()) {
    if (isMobile) await btn.focus();
    else await btn.hover();
    await settle(page);
  }
  if (colorScheme === "dark")
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await check();
});

test("07, 21 · named type slider, responsive sample, edits survive resizing", async ({
  page,
  isMobile,
}) => {
  await page.goto("/guide.html#type");
  const size = page.getByRole("slider", { name: "Size" }),
    sample = page.locator("#tester");
  await sample.fill("Sample type");
  for (const key of ["End", "Home", "End"]) {
    await size.press(key);
    await expect(size).toHaveAttribute(
      "aria-valuetext",
      key === "End" ? "112 pixels" : "16 pixels",
    );
    await expect
      .poll(() => sample.evaluate((n) => n.scrollHeight - n.clientHeight))
      .toBeLessThanOrEqual(1);
  }
  if (isMobile) await page.setViewportSize({ width: 320, height: 740 });
  await page.locator("#family").selectOption("Open Sans");
  await expect(sample).toHaveValue("Sample type");
  await expect
    .poll(() => sample.evaluate((n) => n.scrollHeight - n.clientHeight))
    .toBeLessThanOrEqual(1);
});
test("14 · fields, choice silhouettes, focus, counters and resets", async ({
  page,
  isMobile,
}) => {
  const f = await open(page, "fields"),
    number = f.locator("#ah-number"),
    disabled = f.locator("#ah-discount");
  const fill = (el) => el.evaluate((n) => getComputedStyle(n).backgroundColor);
  const rest = await fill(number);
  await expect(disabled).toBeDisabled();
  await expect(disabled).toHaveAccessibleDescription("No discounts available.");
  expect(await fill(disabled)).not.toBe(rest);
  await number.click();
  await expect(number).not.toHaveCSS("box-shadow", "none");
  await expect.poll(() => fill(number)).not.toBe(rest);
  await number.press("Tab");
  await expect(f.locator("#ah-message")).toHaveCSS("outline-width", "2px");
  const master = f.locator("#ah-mixed"),
    radio = f.getByRole("radio", { name: "Monthly reviews" });
  await expect(master).toHaveCSS("border-radius", "5px");
  await expect(radio).toHaveCSS("border-radius", "10px");
  await expect(master).toHaveJSProperty("indeterminate", true);
  if (isMobile) await master.tap();
  else await master.click();
  await f.getByRole("checkbox", { name: "AI products" }).uncheck();
  await expect(master).toHaveJSProperty("indeterminate", true);
  await radio.check();
  await expect(f.getByRole("radio", { name: "One project" })).not.toBeChecked();
  await f.getByRole("switch").uncheck();
  await expect(
    f.getByRole("checkbox", { name: "Weekend sessions" }),
  ).toBeDisabled();
  await f.locator("#ah-range").press("End");
  await expect(f.locator("#ah-range-out")).toContainText("40 hours");
  await f.locator("#ah-message").fill("a".repeat(300));
  await expect(f.locator("#ah-count")).toHaveText("0 characters left");
  await f.getByRole("button", { name: "Reset" }).click();
  await expect(master).toHaveJSProperty("indeterminate", true);
  await expect(f.locator("#ah-range-out")).toHaveText("12 hours");
});

test("20, 22 · mobile menu returns focus, playback respects manual steps", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  if (isMobile) {
    const menu = page.locator("#menu");
    await menu.press("Enter");
    await menu.press("Tab");
    await expect(page.locator("#nav a").first()).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(menu).toBeFocused();
    await menu.press("Escape");
    await expect(menu).toHaveAttribute("aria-expanded", "false");
  }
  const next = page.locator("#next-panel"),
    play = page.locator("#play-strip");
  await next.click();
  await play.click();
  await expect(page.locator("#panel-count")).toHaveText("2 of 3");
  await play.click();
  await expect(play).toHaveAccessibleName("Resume");
  await next.click();
  await expect(play).toHaveAccessibleName("Replay excerpt");
  await play.click();
  await expect(page.locator("#panel-count")).toHaveText("1 of 3");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(play).toBeHidden();
  await next.click();
  await expect(page.locator("#panel-count")).toHaveText("2 of 3");
});

test("16 · catalogue layouts, themes and target sizes at all four breakpoints", async ({
  page,
  isMobile,
  colorScheme,
}) => {
  const f = await open(page, views[0]);
  for (const width of isMobile ? [390, 320] : [1440, 768]) {
    await page.setViewportSize({ width, height: 880 });
    await expect(page.locator(".devices")).toBeVisible({
      visible: width > 1023,
    });
    await expect(f.locator("html")).toHaveAttribute("data-theme", colorScheme);
    for (const id of views) {
      await choose(page, id);
      const issues = await f
        .locator("[data-preview]:not([hidden])")
        .evaluate((section) => {
          const failures = [];
          if (document.documentElement.scrollWidth > innerWidth + 1)
            failures.push("preview overflow");
          const root = getComputedStyle(document.documentElement);
          const times = [
            "fast",
            "change",
            "enter",
            "face",
            "edge",
            "reveal",
            "comic",
          ].map((key) => parseFloat(root.getPropertyValue("--time-" + key)));
          for (const el of section.querySelectorAll(
            "button,summary,select,input,textarea,a[href]",
          )) {
            const target = el.matches("[type=checkbox],[type=radio]")
              ? el.closest("label")
              : el;
            if (
              !target ||
              !target.getClientRects().length ||
              (el.closest("p") && el.matches("a"))
            )
              continue;
            // Check the cascade as rendered, including native choice marks.
            if (!el.matches(":disabled, [readonly], [type=range]")) {
              const style = getComputedStyle(el);
              const durations = style.transitionDuration
                .split(",")
                .map((t) => Math.round(parseFloat(t) * 1000));
              const label =
                el.id ||
                el.textContent.trim().slice(0, 32) ||
                el.outerHTML.slice(0, 75);
              if (!durations.some(Boolean))
                failures.push(label + " has no transition");
              if (durations.some((ms) => ms && !times.includes(ms)))
                failures.push(label + " uses an unknown duration");
              if (el.matches("[role=switch]") && !el.matches(".ah-switch"))
                failures.push(label + " lacks the sliding thumb");
              if (
                el.matches("[type=checkbox],[type=radio]") &&
                !getComputedStyle(el, "::after")
                  .transitionDuration.split(",")
                  .some((t) => Math.round(parseFloat(t) * 1000) === times[1])
              )
                failures.push(label + " has an untimed mark");
            }
            if (target.offsetWidth < 44 || target.offsetHeight < 44)
              failures.push(
                (el.id || el.textContent.trim().slice(0, 32)) +
                  " " +
                  target.offsetWidth +
                  "×" +
                  target.offsetHeight,
              );
          }
          return failures;
        });
      expect.soft(issues, width + "px " + id).toEqual([]);
      expect
        .soft(
          await page.evaluate(
            () => document.documentElement.scrollWidth - innerWidth,
          ),
          id,
        )
        .toBeLessThanOrEqual(1);
    }
  }
});

test("motion · keyboard disclosures, rapid changes, all studies and reduced motion", async ({
  page,
}) => {
  const f = await open(page, "structure");
  for (const summary of await f.locator("#ah-structure summary").all()) {
    const state = () => summary.evaluate((s) => s.parentElement.open);
    const initial = await state();
    await summary.press("Enter");
    await summary.press("Space");
    await expect.poll(state).toBe(initial);
  }
  await page.goto("/guide.html#motion");
  const studies = page.locator("[data-motion]");
  await expect(studies).toHaveCount(7);
  for (const option of await studies.all()) {
    await option.click();
    const id = await option.getAttribute("data-motion");
    await expect(page.locator('[data-demo-stage="' + id + '"]')).toBeVisible();
    for (const speed of [4, 0, 1]) {
      await page.locator('[data-speed="' + speed + '"]').click();
      await expect(page.locator("#curve")).toContainText(
        speed ? "ms" : "Still",
      );
    }
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("#curve")).toHaveText("Reduced motion is on.");
  await page.locator("[data-motion=choices]").click();
  await expect(
    page.locator("[data-demo-stage=choices] input").first(),
  ).toHaveCSS("transition-duration", "0s");
});

const { test, expect, settle } = require("./fixtures.cjs");
const manifest = require("../docs/ai/manifest.json");
const views = Object.keys(manifest.views);
const chapters = [
  "colour",
  "type",
  "space",
  "logo",
  "icons",
  "motion",
  "patterns",
  "illustrations",
  "fls",
  "ai",
];

async function auditPage(page, name) {
  await settle(page);
  const result = await page.evaluate(async () => {
    const { violations } = await window.axe.run(document, {
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
      },
      resultTypes: ["violations"],
    });
    return violations.map((rule) => [
      rule.id,
      rule.nodes.map((node) => node.target.join(" ")),
    ]);
  });
  expect.soft(result, name).toEqual([]);
}

test("accessibility · landing, guide and every standalone preview", async ({
  page,
}) => {
  test.setTimeout(120000);
  for (const route of ["/", "/guide.html", "/library.html"]) {
    await page.goto(route);
    await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
    if (route === "/") await auditPage(page, "landing");
    if (route === "/guide.html") {
      for (const chapter of chapters) {
        await page.goto("/guide.html#" + chapter);
        await expect(page.locator("#" + chapter)).toBeVisible();
        await auditPage(page, chapter);
      }
    }
    if (route === "/library.html") {
      for (const id of views) {
        await page.locator("#preview-select").selectOption(id);
        await expect(page.locator("[data-preview=" + id + "]")).toBeVisible();
        await auditPage(page, id);
      }
    }
  }
});
test("guide · all chapters fit and interactive targets meet the design tokens", async ({
  page,
  isMobile,
  colorScheme,
}) => {
  test.setTimeout(60000);
  for (const width of isMobile ? [320, 390] : [768, 1440]) {
    await page.setViewportSize({ width, height: 840 });
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute(
      "data-theme",
      colorScheme,
    );
    for (const chapter of ["landing", ...chapters]) {
      if (chapter !== "landing") {
        await page.goto("/guide.html#" + chapter);
        await expect(page.locator("#" + chapter)).toBeVisible();
      }
      await page.evaluate(() => document.fonts.ready);
      const issues = await page.evaluate(() => {
        const list = [];
        if (document.documentElement.scrollWidth > innerWidth + 1)
          list.push("horizontal overflow");
        for (const n of document.querySelectorAll("button,summary,nav a")) {
          if (!n.getClientRects().length || n.closest("[inert]")) continue;
          if (n.offsetWidth < 44 || n.offsetHeight < 44)
            list.push([
              n.id || n.innerText || n.getAttribute("aria-label"),
              n.offsetWidth,
              n.offsetHeight,
            ]);
        }
        return list;
      });
      expect.soft(issues, width + " " + chapter).toEqual([]);
    }
  }
});
const studies = manifest.illustrationCatalogue;
const pathFor = (row) => "assets/illustrations/" + row.file;
test("art direction · gallery and approved files agree across themes", async ({
  page,
}, info) => {
  await page.goto("/guide.html#illustrations");
  const images = page.locator("#art-gallery img");
  await expect(images).toHaveCount(studies.length);
  const files = () =>
    images.evaluateAll((list) =>
      list.map((img) => [img.getAttribute("src"), img.alt]),
    );
  const expected = studies.map((row) => [pathFor(row), row.alt]);
  expect(await files()).toEqual(expected);
  await page.locator("[data-theme-toggle]").click();
  expect(await files()).toEqual(expected);
  if (info.project.name === "chromium-desktop-light") {
    test.setTimeout(90000);
    // Decode in small groups to avoid retaining all full-resolution bitmaps.
    for (let i = 0; i < studies.length; i += 6) {
      const errors = await images.evaluateAll(async (list, start) => {
        const group = list.slice(start, start + 6);
        await Promise.all(
          group.map((img) => {
            img.loading = "eager";
            return img.decode();
          }),
        );
        return group
          .filter(
            (img) => img.naturalWidth !== 1536 || img.naturalHeight !== 1024,
          )
          .map((img) => img.src);
      }, i);
      expect(errors).toEqual([]);
    }
  }
});
test("art direction · series, search and composition guides", async ({
  page,
}) => {
  await page.goto("/guide.html#illustrations");
  const cards = page.locator("#art-gallery figure:visible");
  await page.locator("#art-guides").click();
  await page.locator("#art-small").click();
  for (const series of new Set(studies.map((row) => row.series))) {
    const button = page.locator('[data-series="' + series + '"]');
    await button.press("Enter");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(cards).toHaveCount(
      studies.filter((row) => row.series === series).length,
    );
    await expect(cards.first().locator("svg")).toBeVisible();
    expect(
      (await cards.first().locator("img").boundingBox()).width,
    ).toBeLessThanOrEqual(144);
  }
  await page.locator('[data-series="All"]').press("Enter");
  const search = page.locator("#art-search");
  await search.fill("86b");
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toContainText("Curtain call in orange");
  await search.fill("121");
  await expect(cards).toHaveText(["121A · In stride", "121B · Hand on hip"]);
  await search.fill("121b");
  await expect(cards).toHaveText(["121B · Hand on hip"]);
  await search.fill("161");
  await expect(cards).toHaveText(["161 · The catch"]);
  await search.fill("177");
  await expect(cards).toHaveText(["177 · The runway"]);
  await search.fill("183");
  await expect(cards).toHaveText(["183 · Unmasked"]);
  await search.fill("197");
  await expect(cards).toHaveText(["197 · Last train"]);
  await search.fill("77");
  await expect(cards).toHaveCount(0);
  await expect(page.locator("#art-count")).toContainText("No matches");
  await search.fill("cranes");
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toContainText("Magical");
  await search.clear();
  await expect(cards).toHaveCount(studies.length);
});
test("art direction · step through filtered results and return to the drawing", async ({
  page,
}) => {
  await page.goto("/guide.html#drawings");
  const dialog = page.locator("#lightbox"),
    lead = page.locator(".art-lead");
  await lead.press("Enter");
  await expect(dialog.locator("img")).toHaveAttribute(
    "src",
    await lead.locator("img").getAttribute("src"),
  );
  await page.keyboard.press("Escape");
  await expect(lead).toBeFocused();
  await page.locator('[data-series="FLS"]').click();
  const first = page.locator(".art-stage:visible").first();
  await first.press("Enter");
  await expect(dialog).toBeVisible();
  await expect(page.locator("#close")).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(dialog.locator("img")).toHaveAttribute(
    "src",
    pathFor(studies.at(-1)),
  );
  await page.locator("#art-next").click();
  await expect(page.locator("#art-title")).toHaveText("F1 · Surveying");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#art-file")).toHaveAttribute(
    "href",
    pathFor(studies.at(-2)),
  );
  await page.locator("#close").click();
  await expect(first).toBeFocused();
});

test("theme persistence, icon names and AI draft retention", async ({
  page,
  colorScheme,
}) => {
  await page.goto("/guide.html#icons");
  const theme = page.locator("[data-theme-toggle]");
  await theme.click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute(
    "data-theme",
    colorScheme === "dark" ? "light" : "dark",
  );
  await expect(page.locator("#icon-list button")).toHaveCount(22);
  for (const button of await page.locator("#icon-list button").all())
    await expect(button).toHaveAccessibleName(/Copy .+ SVG/i);
  await page.goto("/guide.html#ai");
  const task = page.locator("#task"),
    prompt = page.locator("#prompt");
  await prompt.fill("Keep my edited brief.");
  for (const option of await task
    .locator("option")
    .evaluateAll((ns) => ns.map((n) => n.value))) {
    await task.selectOption(option);
    await expect(page.locator("#get-skill")).toHaveAttribute(
      "href",
      "ai/artlesshand-" + option + ".zip",
    );
  }
  await task.selectOption("ui");
  await expect(prompt).toHaveValue("Keep my edited brief.");
  await prompt.clear();
  await page.locator("#copy-prompt").click();
  await expect(prompt).toBeFocused();
});

test("landing · both figures and the full ring fit on the page", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  const feature = page.locator(".drawing-story .feature"),
    image = feature.locator("img");
  await expect(image).toHaveCSS("mask-image", /carrying-the-circle-mask\.svg/);
  const opacity = await image.evaluate(async (img) => {
    const mask = new Image();
    mask.src = getComputedStyle(img).maskImage.match(/url\("([^"]+)"\)/)[1];
    await mask.decode();
    const canvas = document.createElement("canvas");
    canvas.width = mask.naturalWidth;
    canvas.height = mask.naturalHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(mask, 0, 0);
    const alpha = (x, y) => ctx.getImageData(x, y, 1, 1).data[3];
    return {
      paper: [alpha(10, 10), alpha(755, 410), alpha(750, 800)],
      ink: [alpha(485, 370), alpha(590, 410), alpha(988, 340)],
    };
  });
  expect(opacity).toEqual({ paper: [0, 0, 0], ink: [255, 255, 255] });
  for (const width of isMobile ? [320, 390] : [741, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((n) => n.decode());
    await settle(page);
    await expect(image).toHaveAttribute("src", pathFor(studies[1]));
    const box = await image.boundingBox(),
      frame = await feature.boundingBox();
    expect(box.width / box.height).toBeCloseTo(1.5, 2);
    expect(box.height).toBeCloseTo(frame.height, 0);
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(width);
  }
});

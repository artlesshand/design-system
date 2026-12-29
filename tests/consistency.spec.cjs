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
test("art direction · every topic has four distinct series and keeps its controls", async ({
  page,
  colorScheme,
}) => {
  await page.goto("/guide.html#illustrations");
  const topics = page.locator("#art-topics button");
  const series = page.locator("[data-series]");
  const pair = page.locator("#art-pair");
  await expect(topics).toHaveCount(7);
  await expect(series).toHaveCount(4);
  await expect(series.first()).toHaveAttribute("aria-pressed", "true");
  await page.locator("#art-guides").click();
  await page.locator("#art-small").click();
  const covered = new Set();
  for (const tab of await topics.all()) {
    await tab.click();
    const papers =
      (await tab.textContent()) === "Dark paper"
        ? ["light", "dark"]
        : [colorScheme, colorScheme];
    const sources = new Set();
    const originals = new Map();
    for (const button of await series.all()) {
      const setting = await button.getAttribute("data-series");
      await button.press("Enter");
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(tab).toHaveAttribute("aria-pressed", "true");
      await expect(pair).toHaveClass(/marked/);
      await expect(pair).toHaveClass(/miniature/);
      await expect(pair.locator("figure")).toHaveCount(2);
      await expect(
        pair.locator(".construction path:first-child[d^='M']"),
      ).toHaveCount(2);
      for (const [index, image] of (
        await pair.locator("img").all()
      ).entries()) {
        await image.scrollIntoViewIfNeeded();
        const src = await image.evaluate(async (img) => {
          await img.decode();
          return img.getAttribute("src");
        });
        const id = src
          .split("/")
          .pop()
          .replace(/(-dark)?\.webp$/, "");
        expect(manifest.illustrations[id][papers[index]]).toContain(src);
        const original = { harbour: "print", pottery: "studio" }[setting];
        if (original) {
          const key = originals.get(original + index);
          expect(id).toBe(manifest.illustrationPairs[key]);
        } else {
          originals.set(setting + index, id);
        }
        covered.add(id);
        sources.add(src);
      }
    }
    expect(sources.size).toBe(8);
  }
  expect([...covered].sort()).toEqual(
    Object.keys(manifest.illustrations).sort(),
  );
  await page.locator("#art-guides").click();
  await page.locator("#art-small").click();
  await expect(pair).not.toHaveClass(/marked|miniature/);
});
test("art direction · Letterform, keyboard focus and return from a study", async ({
  page,
  colorScheme,
  browserName,
}) => {
  await page.goto("/guide.html#drawings");
  const lead = page.locator("#drawings");
  await expect(lead.locator("figcaption")).toContainText("pencil");
  await expect(page.locator("#illustrations [download]")).toHaveCount(0);
  await expect(lead.locator("img")).toHaveAttribute(
    "src",
    "assets/letterform" + (colorScheme === "dark" ? "-dark" : "") + ".webp",
  );
  const dialog = page.locator("#lightbox");
  async function openAndReturn(button) {
    await button.press("Enter");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("img")).toHaveAttribute(
      "src",
      await button.locator("img").getAttribute("src"),
    );
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();
  }
  await openAndReturn(lead.locator("button"));
  await page
    .locator("#art-topics")
    .getByRole("button", { name: "Gaze" })
    .press("Enter");
  await settle(page);
  const pair = page.locator("#art-pair button");
  await openAndReturn(pair.first());
  // WebKit on macOS follows the system's keyboard navigation setting for Tab.
  if (browserName === "chromium") {
    await page.keyboard.press("Tab");
    await expect(pair.last()).toBeFocused();
  }
  await openAndReturn(pair.last());
});
// Top-left coordinates for 522 × 390 details at native resolution.
// Keep gaze and support visible beside the grip, in identical windows on both papers.
const artDetails = {
  vase: [
    [399, 109],
    [478, 513],
    [0, 614],
  ],
  glaze: [
    [421, 44],
    [250, 425],
    [1008, 634],
  ],
  crates: [
    [441, 0],
    [402, 424],
    [795, 619],
  ],
  exchange: [
    [435, 18],
    [252, 215],
    [848, 203],
    [510, 634],
  ],
  rim: [[610, 46]],
  hang: [
    [103, 0],
    [1009, 0],
  ],
};

// Show the files opened in the gallery side by side for an anatomical review.
// Use a separate page so building the sheets cannot change the gallery state.
async function attachEditionSheets(page, studies, info) {
  const sheet = await page.context().newPage();
  try {
    await sheet.setContent(`<!doctype html><style>
      body { margin: 0; display: grid; grid-template-columns: repeat(2, 522px);
             width: max-content; gap: 6px; background: #aaa }
      img { display: block; width: 522px }
    </style>`);
    const details = studies.flatMap(({ id, sources }) =>
      (artDetails[id] || []).map(([x, y]) => ({ id, sources, x, y })),
    );
    for (const { id, x, y } of details) {
      expect(x >= 0 && x + 522 <= 1536, id + " detail width").toBe(true);
      expect(y >= 0 && y + 390 <= 1024, id + " detail height").toBe(true);
    }
    for (const group of [studies, details]) {
      for (let i = 0; i < group.length; i += 3) {
        const rows = group.slice(i, i + 3);
        await sheet.evaluate(
          async (items) => {
            document.body.replaceChildren();
            await Promise.all(
              items.map(({ src, x, y }) => {
                const img = new Image();
                if (x !== undefined) {
                  img.style.cssText = `height:390px;object-fit:none;object-position:-${x}px -${y}px`;
                }
                img.src = src;
                document.body.append(img);
                return img.decode();
              }),
            );
          },
          rows.flatMap(({ sources, x, y }) =>
            sources.map((src) => ({ src, x, y })),
          ),
        );
        const label = group === details ? "Details · " : "";
        await info.attach(label + rows.map((row) => row.id).join(", "), {
          body: await sheet.locator("body").screenshot(),
          contentType: "image/png",
        });
      }
    }
  } finally {
    await sheet.close();
  }
}

for (const [settings, expected] of [
  [["print", "studio"], Object.keys(manifest.illustrationPairs)],
  [["harbour", "pottery"], Object.values(manifest.illustrationPairs)],
]) {
  test(
    "art direction · compare both editions in " + settings.join(" and "),
    async ({ page, hasTouch }, info) => {
      await page.goto("/guide.html#illustrations");
      const dialog = page.locator("#lightbox");
      const visited = new Map();
      const activate = (button) => (hasTouch ? button.tap() : button.click());
      async function checkEditions(button) {
        const src = await button.locator("img").getAttribute("src");
        const id = src
          .split("/")
          .pop()
          .replace(/(-dark)?\.webp$/, "");
        if (visited.has(id)) return;
        const sources = [];
        visited.set(id, sources);
        await activate(button);
        await expect(dialog).toBeVisible();
        await expect(dialog.locator("img")).toHaveAttribute("src", src);
        await expect(dialog.locator("p")).not.toBeEmpty();
        for (const mode of ["light", "dark"]) {
          await activate(dialog.locator('[data-edition="' + mode + '"]'));
          const image = dialog.locator("img");
          await expect(image).toHaveAttribute(
            "src",
            "assets/" + manifest.illustrations[id][mode].split("/").pop(),
          );
          await expect(image).toHaveAttribute("alt", /\S/);
          const { url, size } = await image.evaluate(async (img) => {
            await img.decode();
            return {
              url: img.currentSrc,
              size: [img.naturalWidth, img.naturalHeight],
            };
          });
          expect(size, id + " on " + mode).toEqual([1536, 1024]);
          sources.push(url);
        }
        await activate(dialog.locator("#close"));
        await expect(dialog).toBeHidden();
      }
      if (settings.includes("studio"))
        await checkEditions(page.locator(".art-lead"));
      for (const setting of settings) {
        await activate(page.locator('[data-series="' + setting + '"]'));
        for (const topic of await page.locator("#art-topics button").all()) {
          await activate(topic);
          for (const button of await page.locator("#art-pair button").all())
            await checkEditions(button);
        }
      }
      expect([...visited.keys()].sort()).toEqual([...expected].sort());
      if (info.project.name === "chromium-desktop-light") {
        await attachEditionSheets(
          page,
          expected.map((id) => ({ id, sources: visited.get(id) })),
          info,
        );
      }
    },
  );
}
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

test("landing · wrists meet the change of paper", async ({
  page,
  isMobile,
  colorScheme,
}, info) => {
  await page.goto("/");
  const story = page.locator(".drawing-story");
  const image = story.locator("img");
  for (const width of isMobile ? [320, 390] : [741, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await story.scrollIntoViewIfNeeded();
    await image.evaluate((n) => n.decode());
    await settle(page);
    await expect(image).toHaveAttribute(
      "src",
      colorScheme === "dark" ? "assets/frames-dark.webp" : "assets/frames.webp",
    );
    // The intersection observer can start the entrance after settle() returns.
    // Measure all three edges in one frame and require the final alignment.
    await expect(async () => {
      const { crop, next, original } = await story.evaluate((section) => {
        const feature = section.querySelector(".feature");
        return {
          crop: feature.getBoundingClientRect().toJSON(),
          next: document
            .querySelector(".studio-story")
            .getBoundingClientRect()
            .toJSON(),
          original: feature
            .querySelector("img")
            .getBoundingClientRect()
            .toJSON(),
        };
      });
      expect(Math.abs(crop.bottom - next.top)).toBeLessThan(1);
      expect(Math.abs(crop.top - original.top)).toBeLessThan(1);
      // Show the wrists and stop above the cuffs, which start at 83%.
      expect(crop.height / original.height).toBeLessThan(0.825);
      expect(crop.height / original.height).toBeGreaterThan(0.77);
    }).toPass({ timeout: 4000 });
    await expect(story.locator(".feature")).toHaveCSS("overflow", "clip");
    const paper = await page
      .locator("body")
      .evaluate((n) => getComputedStyle(n).backgroundColor);
    await expect(story).not.toHaveCSS("background-color", paper);
    await expect(story).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    const { y, height } = await story.boundingBox();
    const path = info.outputPath("hands-" + width + ".png");
    await page.screenshot({
      path,
      clip: { x: 0, y, width, height: height + 40 },
    });
    await info.attach("Hands at " + width, { path, contentType: "image/png" });
  }
});

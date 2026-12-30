const { test, expect, open, choose } = require("./fixtures.cjs");

test("01, 15 · selection belongs to the visible rows after sorting and filtering", async ({
  page,
  isMobile,
}) => {
  const f = await open(page, "data"),
    find = f.locator("#find-project"),
    save = f.locator("#save-rows"),
    all = f.locator("#select-visible");
  const atlas = f.getByLabel("Select Atlas");
  await atlas.check();
  await expect(all).toHaveJSProperty("indeterminate", true);
  if (isMobile) {
    expect(
      Math.abs((await all.boundingBox()).x - (await atlas.boundingBox()).x),
    ).toBeLessThan(1);
    await f.locator("#sort-projects").selectOption("1:-1");
    await expect(f.locator("#sort-projects")).toHaveAccessibleName("Sort by");
    await expect(f.locator("#rows tr").first()).toContainText("Published");
  } else {
    await f.locator('[data-sort="1"]').click();
    await expect(f.locator("th[aria-sort]")).toHaveAttribute(
      "aria-sort",
      "ascending",
    );
  }
  await expect(atlas).toBeChecked();
  await find.fill("CROX");
  await expect(save).toBeDisabled();
  await all.check();
  await find.fill("qqq");
  await expect(save).toBeDisabled();
  await expect(all).toBeDisabled();
  await expect(f.locator("#selection")).toHaveText("No matching projects.");
  await find.clear();
  await expect(atlas).not.toBeChecked();
  await atlas.check();
  await save.click();
  await f.locator("#show-saved").click();
  await expect(f.locator("#rows tr")).toHaveCount(1);
  await all.check();
  await expect(save).toHaveText("Remove from shortlist");
  await find.fill("nothing");
  await expect(save).toBeDisabled();
  await find.clear();
  await all.check();
  await save.click();
  await expect(f.locator("#selection")).toContainText("shortlist is empty");
});

test("02, 08 · validation survives unrelated edits and restore requires an explicit action", async ({
  page,
}) => {
  const f = await open(page, "mobile"),
    email = f.locator("#ah-mobile-email"),
    service = f.locator("#ah-mobile-service"),
    saved = f.locator('[data-tool="Saved"]');
  await email.fill("wrong");
  await f.locator("#ah-mobile-save").click();
  await service.selectOption("Product strategy");
  await expect(email).toHaveAccessibleDescription(
    "Enter a valid email address.",
  );
  await expect(f.locator("#ah-draft-error")).toBeVisible();
  await email.fill("test@example.org");
  await email.press("Enter");
  await expect(f.locator("#ah-mobile-save-status")).toHaveText("Draft saved.");
  await service.selectOption("Design systems");
  await email.fill("new@example.org");
  await f.locator('[data-tool="Settings"]').click();
  await f.locator("#ah-show-email").uncheck();
  await saved.click();
  await expect(f.locator("#ah-saved-email")).toHaveText("Email hidden");
  await f.locator("#ah-edit-draft").click();
  await expect(service).toHaveValue("Design systems");
  await expect(email).toHaveValue("new@example.org");
  await saved.click();
  await f.locator("#ah-restore-draft").click();
  await expect(service).toHaveValue("Product strategy");
  await expect(email).toHaveValue("test@example.org");
  await f.locator("#ah-sheet-open").click();
  await f.locator("[name=mobile-filter][value=Systems]").check();
  await f.locator("#ah-sheet-apply").click();
  await f.locator("#ah-sheet-open").click();
  await f.locator("[name=mobile-filter][value=Research]").check();
  await page.keyboard.press("Escape");
  await expect(f.locator("#ah-sheet-open")).toBeFocused();
  await expect(f.locator("#ah-sheet-open")).toHaveText(/Design systems/);
});

async function unobstructed(page, target) {
  await expect(target).toBeFocused();
  await expect
    .poll(async () => {
      const box = await target.boundingBox(),
        bar = await page.locator(".bar").boundingBox();
      return (
        box.y >= bar.y + bar.height - 1 &&
        box.y + box.height <= page.viewportSize().height + 1
      );
    })
    .toBe(true);
}
test("03, 19 · focus clears sticky controls after reload, reverse tab and expansion", async ({
  page,
}) => {
  const f = await open(page, "fields");
  await page.reload();
  await expect(page.locator("#frame")).toHaveAttribute("data-ready", "");
  for (const expanded of [false, true]) {
    if (expanded) await page.locator("[data-expand]").click();
    await f.locator("#ah-message").press("Shift+Tab");
    await unobstructed(page, f.locator("#ah-number"));
    if (expanded) await page.keyboard.press("Escape");
  }
  await choose(page, "home");
  await f.locator('a[href="#ah-selected-work"]').click();
  await unobstructed(page, f.locator("#ah-selected-work"));
});
test("04, 09 · search navigates without submitting, returning remasks the password", async ({
  page,
}) => {
  const f = await open(page, "fields"),
    search = f.locator("#ah-search");
  await f.locator("#ah-reveal").click();
  await expect(f.locator("#ah-password")).toHaveAttribute("type", "text");
  await search.fill("absent-example");
  await search.press("Enter");
  await expect(f.locator("#ah-search-result")).toHaveText(
    "No components found.",
  );
  await search.press("Escape");
  await expect(search).toHaveValue("");
  await search.fill("pagination");
  await expect(search).toHaveAccessibleName("Find a component");
  await search.press("Enter");
  await expect(f.locator("#ah-navigation")).toBeVisible();
  await page.goBack();
  await expect(f.locator("#ah-password")).toHaveAttribute("type", "password");
  await expect(f.locator("#ah-reveal")).toHaveAccessibleName("Show password");
  await expect(f.locator("#ah-error-summary")).toBeHidden();
});
test("10, 11, 12 · multi-error recovery, stable names and independent attachment removal", async ({
  page,
}) => {
  const f = await open(page, "fields"),
    files = f.locator("#ah-files"),
    email = f.locator("#ah-full-email"),
    brief = f.locator("#ah-message"),
    links = f.locator("#ah-error-links a");
  await brief.fill("Keep this brief");
  await files.setInputFiles("docs/assets/working-paper.docx");
  await f.locator("#ah-remove-file").click();
  await expect(files).toBeFocused();
  await expect(files).toHaveValue("");
  await expect(brief).toHaveValue("Keep this brief");
  await expect(brief).toHaveAccessibleName("Project brief");
  await f.locator("#ah-full-url").fill("example");
  await f.locator("#ah-number").fill("101");
  await f.locator("#ah-submit").click();
  await expect(links).toHaveCount(3);
  await expect(email).toBeFocused();
  await expect(email).toHaveAccessibleName("Email");
  await expect(email).toHaveAccessibleDescription(/name@example/);
  await email.fill("test@example.org");
  await expect(links).toHaveCount(2);
  await links.first().click();
  await expect(f.locator("#ah-full-url")).toBeFocused();
  await f.locator("#ah-full-url").fill("https://example.org");
  await f.locator("#ah-number").fill("100");
  await expect(f.locator("#ah-error-summary")).toBeHidden();
  await f.locator("#ah-submit").click();
  await expect(f.locator("#ah-submit-status")).toContainText("Fields checked");
  await choose(page, "forms");
  await f.locator("#ah-contact-submit").click();
  await expect(f.locator("#ah-contact-form [aria-invalid=true]")).toHaveCount(
    3,
  );
  await expect(f.locator("#ah-contact-email")).toHaveAccessibleName("Email");
  for (const [id, text] of [
    ["name", "Sample"],
    ["email", "test@example.org"],
    ["message", "W".repeat(288)],
  ])
    await f.locator("#ah-contact-" + id).fill(text);
  await f.locator("#ah-contact-submit").click();
  await expect(f.locator("#ah-contact-result")).toBeFocused();
  await f.locator("#edit-message").click();
  await expect(f.locator("#ah-contact-message")).toBeFocused();
});
test("13, 23, 24 · paging never reverses itself and all checklist destinations are links", async ({
  page,
}) => {
  const f = await open(page, "navigation");
  await f.locator("#ah-next").press("Enter");
  await expect(f.locator("#ah-page-numbers [aria-current]")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(f.locator("#ah-page-label")).toHaveText("Page 2 of 2");
  await f.locator("#ah-prev").press("Enter");
  await expect(f.locator("#ah-page-numbers [aria-current]")).toBeFocused();
  await f.locator('[data-filter="Product"]').click();
  await expect(f.locator(".ah-pagination")).toBeHidden();
  await expect(f.locator(".ah-breadcrumb a")).toHaveCount(2);
  await choose(page, "audit");
  const links = f.locator(".review-links a");
  const ids = await links.evaluateAll((nodes) =>
    nodes.map((n) => new URL(n.href).searchParams.get("view")).sort(),
  );
  const expected = await f.locator("[data-preview]").evaluateAll((nodes) =>
    nodes
      .map((n) => n.dataset.preview)
      .filter((v) => v !== "audit")
      .sort(),
  );
  expect(ids).toEqual(expected);
  await links.first().press("Enter");
  await expect(f.locator("#ah-components")).toBeVisible();
});
test("17, 18 · dialog closes before its parent and messages reflect removal", async ({
  page,
}) => {
  const f = await open(page, "motion"),
    expand = page.locator("[data-expand]"),
    save = f.locator("#ah-open-dialog");
  await expand.click();
  await save.click();
  await expect(f.locator("#ah-dialog")).toBeVisible();
  await expect(expand.locator("xpath=ancestor::*[@inert]")).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(save).toBeFocused();
  await expect(expand).toHaveAttribute("aria-expanded", "true");
  await save.click();
  await f.locator("#ah-dialog-confirm").click();
  await expect(save).toBeDisabled();
  await f.getByRole("button", { name: "Remove Carrying the circle" }).click();
  await f.locator('[data-feedback="success"]').click();
  await expect(f.locator("#proof-feedback")).not.toContainText("saved");
  await expect(f.locator("#ah-loading-area")).toContainText("No saved proofs");
  await expand.click();
  await expect(expand).toHaveAttribute("aria-expanded", "false");
});

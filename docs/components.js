const catalogue = get("#catalogue"),
  frame = get("#frame");
const browse = get("#browse"),
  choices = get("#choices"),
  search = get("#search");

const compactCatalogue = matchMedia("(max-width:1023px)");
function showChoices(open) {
  browse.setAttribute("aria-expanded", String(open));
  browse.setAttribute(
    "aria-label",
    (open ? "Close list" : "Browse components") +
      ", " +
      get("#current").textContent,
  );

  choices.inert = compactCatalogue.matches && !open;
  if (choices.hidden === choices.inert) return;
  choices.hidden = choices.inert;
  if (open) choices.scrollTop = 0;
}
browse.onclick = () =>
  showChoices(browse.getAttribute("aria-expanded") !== "true");
const sidebar = browse.parentElement;
const bar = get(".bar");
const stage = get(".stage");
function arrangeCatalogue() {
  if (get(".preview.expanded")) get("[data-expand]").click();
  if (compactCatalogue.matches) bar.prepend(sidebar);
  else get(".workbench").prepend(sidebar);
  showChoices(false);
  sizeOptions();
}
compactCatalogue.addEventListener("change", arrangeCatalogue);
arrangeCatalogue();
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && browse.getAttribute("aria-expanded") === "true") {
    showChoices(false);
    browse.focus({ preventScroll: true });
  }
});
function dismissChoices(e) {
  if (
    browse.getAttribute("aria-expanded") === "true" &&
    !browse.parentElement.contains(e.target)
  )
    showChoices(false);
}
document.addEventListener("pointerdown", dismissChoices);
document.addEventListener("focusin", dismissChoices);
window.addEventListener("blur", () => {
  if (compactCatalogue.matches) showChoices(false);
});
const groups = [];
let group;
for (const [id, label] of entries) {
  if (!label) {
    group = document.createElement("div");
    const summary = document.createElement("h3");
    summary.textContent = id;
    group.append(summary);
    groups.push(group);
    catalogue.append(group);
    continue;
  }
  const b = document.createElement("button");
  b.dataset.view = id;
  b.textContent = label;
  group.append(b);
}
const items = all("[data-view]");
function filter() {
  const matches = findPreviews(search.value);
  for (const item of items) {
    const hidden = !matches.includes(item.dataset.view);
    if (item.hidden !== hidden) item.hidden = hidden;
  }
  for (const group of groups) {
    group.hidden = !group.querySelector("button:not([hidden])");
  }
  get("#empty").hidden = items.some((b) => !b.hidden);
}
choices.onkeydown = (e) => {
  if (e.key !== "Escape") return;
  e.stopPropagation();
  search.value = "";
  filter();
  if (compactCatalogue.matches) {
    showChoices(false);
    browse.focus();
  } else search.focus();
};
get("#search").oninput = filter;
get("#search").onkeydown = (e) => {
  if (e.key !== "Enter" || e.isComposing) return;
  e.preventDefault();
  items.find((b) => !b.hidden)?.click();
};
const preview = get("#preview");
let current;
function choose(view, push = true, fromPreview = false) {
  const item = items.find((b) => b.dataset.view === view) || items[0];
  const changed = current !== item;
  current = item;
  if (changed) {
    const id = item.dataset.view;
    if (push) history.pushState(null, "", "?view=" + id);
    setPressed("[data-view]", item);
    get("#current").textContent = item.textContent;
    document.title = item.textContent + " — Artless System";
    frame.title = item.textContent + " preview";
    // Mount the catalogue once. A selection never navigates the iframe.
    if (!frame.hasAttribute("src")) frame.src = "library.html?view=" + id;
    else frame.contentWindow.showPreview?.(id, fromPreview);
  }
  if (search.value) {
    search.value = "";
    filter();
  }
  const returnFocus = choices.contains(document.activeElement);
  if (compactCatalogue.matches) {
    showChoices(false);
    if (returnFocus) browse.focus({ preventScroll: true });
  } else if (returnFocus && document.activeElement === search)
    item.focus({ preventScroll: true });
  if (push || (changed && frame.hasAttribute("data-ready"))) {
    if (preview.classList.contains("expanded")) preview.scrollTop = 0;
    else window.scrollTo({ top: 0, behavior: "instant" });
  }
}
items.forEach((b) => (b.onclick = () => choose(b.dataset.view)));
function restoreView() {
  choose(new URLSearchParams(location.search).get("view"), false);
}
window.addEventListener("popstate", restoreView);
// The iframe grows to fit its page. The browser cannot account for the
// parent toolbar when it scrolls a focused child into view.
function revealFocus(event) {
  const target = event.target;
  if (target.matches("[data-preview]")) return;
  requestAnimationFrame(() => {
    if (!target.isConnected || target !== frame.contentDocument?.activeElement)
      return;
    const rect = target.getBoundingClientRect();
    const y = frame.getBoundingClientRect().top;
    const scroll = preview.classList.contains("expanded") ? preview : window;
    const top = Math.max(0, bar.getBoundingClientRect().bottom) + 10;
    const bottom = window.innerHeight - 10;
    const start = y + rect.top,
      end = y + rect.bottom;
    if (start < top || end > bottom) {
      const offset =
        rect.height > bottom - top || start < top ? start - top : end - bottom;
      scroll.scrollBy({ top: offset, behavior: "instant" });
    }
  });
}
// Change only the preview clock. Toolbar and keyboard controls stay immediate.
const slow = get("#slow-preview");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
function previewSpeed(on) {
  const enabled = on && !reducedMotion.matches;
  slow.hidden = reducedMotion.matches;
  slow.setAttribute("aria-pressed", String(enabled));
  const root = frame.contentDocument?.documentElement;
  if (!root || !frame.hasAttribute("data-ready")) return;
  const tokens = getComputedStyle(root);
  for (const key of [
    "fast",
    "change",
    "enter",
    "face",
    "edge",
    "comic",
    "reveal",
  ]) {
    const prop = "--motion-" + key;
    if (enabled)
      root.style.setProperty(
        prop,
        4 * parseFloat(tokens.getPropertyValue("--time-" + key)) + "ms",
      );
    else root.style.removeProperty(prop);
  }
}
slow.onclick = () => previewSpeed(slow.getAttribute("aria-pressed") !== "true");
reducedMotion.addEventListener("change", () => previewSpeed(false));
previewSpeed(false);
frame.addEventListener("preview-ready", () => {
  frame.contentDocument.addEventListener("focusin", revealFocus);
  frame.dataset.ready = "";
  previewSpeed(slow.getAttribute("aria-pressed") === "true");
  sizeOptions();
  frame.contentWindow.showPreview(current.dataset.view);
});
frame.addEventListener("preview-navigate", (e) => choose(e.detail, true, true));
restoreView();

// A preview is never wider than the space that contains it.
function sizeOptions() {
  const available = stage.clientWidth;
  const tablet = get("[data-width=tablet]");
  const wide = get("[data-width=wide]");
  const compact = compactCatalogue.matches;
  get(".devices").hidden = compact;
  tablet.hidden = available <= 768;
  const label = available >= 960 ? "Desktop" : "Full width";
  if (wide.title !== label) {
    wide.setAttribute("aria-label", label);
    wide.title = label;
    wide.querySelector("span").textContent = label;
  }
  if (compact || (tablet.hidden && stage.dataset.size === "tablet"))
    delete stage.dataset.size;
  setPressed(
    "[data-width]",
    stage.dataset.size ? get("[data-width=" + stage.dataset.size + "]") : wide,
  );
  frame.contentDocument?.documentElement?.classList.toggle(
    "compact-catalogue",
    compact,
  );
}
all("[data-width]").forEach((button) => {
  button.onclick = () => {
    if (button.getAttribute("aria-pressed") === "true") return;
    stage.dataset.size = button.dataset.width;
    sizeOptions();
  };
});
let columnWidth = 0;
new ResizeObserver(([entry]) => {
  if (entry.contentRect.width === columnWidth) return;
  columnWidth = entry.contentRect.width;
  sizeOptions();
}).observe(stage);

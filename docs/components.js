const entries = [
  ["Controls"],
  [
    "components",
    "Buttons & links",
    "action primary secondary disabled input message",
  ],
  ["forms", "Contact form", "email subject message validation review"],
  [
    "fields",
    "Form controls",
    "labels password phone url search date time number select file upload suggestions checkbox radio range toggle switch states invalid",
  ],
  [
    "navigation",
    "Navigation",
    "header pagination breadcrumbs filters tabs breadcrumb",
  ],
  ["mobile", "Mobile patterns", "sheet menu bottom navigation saved enquiry"],
  [
    "motion",
    "Motion & feedback",
    "dialog modal alert progress loading skeleton empty error notification",
  ],
  ["Content"],
  ["data", "Data table", "sort select rows search filter status"],
  ["structure", "Tables & accordion", "spacing disclosure details"],
  ["work", "Work & metrics", "atlas interviews statistics"],
  ["type", "Type & colour", "typography palette text colours"],
  ["Templates"],
  ["home", "Homepage", "portfolio"],
  ["case", "Case study", "atlas"],
  ["document", "Working paper", "document print google docs word brief letter"],
  ["proposal", "Proposal", "document print google docs word scope fees table"],

  ["FLS and review"],
  [
    "fls",
    "FLS buttons",
    "studio primary outline white contact navigation form submit secondary state variations",
  ],

  ["audit", "Component checks", "coverage accessibility benchmark guidelines"],
];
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
for (const [id, label, tags] of entries) {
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
  b.dataset.terms = (
    label +
    " " +
    tags +
    " " +
    group.firstChild.textContent
  ).toLowerCase();
  b.textContent = label;
  group.append(b);
}
const items = all("[data-view]");
function filter() {
  const query = search.value.toLowerCase().trim();
  for (const item of items) {
    const hidden = !item.dataset.terms.includes(query);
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
frame.addEventListener("preview-ready", () => {
  frame.dataset.ready = "";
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
  frame.contentDocument?.documentElement.classList.toggle(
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

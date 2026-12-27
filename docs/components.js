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
frame.addEventListener("load", () => frame.removeAttribute("aria-busy"));
const compactCatalogue = matchMedia("(max-width:900px)");
function showChoices(open, animate = false) {
  browse.setAttribute("aria-expanded", String(open));
  browse.setAttribute(
    "aria-label",
    (open ? "Close list" : "Browse components") +
      ", " +
      get("#current").textContent,
  );
  choices.inert = compactCatalogue.matches && !open;
  artlessMotion.disclose(choices, !choices.inert, animate);
}
browse.onclick = () =>
  showChoices(browse.getAttribute("aria-expanded") !== "true", true);
compactCatalogue.addEventListener("change", () => showChoices(false));
showChoices(false);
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
  for (const item of items) item.hidden = !item.dataset.terms.includes(query);
  for (const group of groups) {
    group.hidden = !group.querySelector("button:not([hidden])");
  }
  get("#empty").hidden = items.some((b) => !b.hidden);
}
choices.onkeydown = (e) => {
  if (e.key !== "Escape") return;
  search.value = "";
  filter();
  if (compactCatalogue.matches) {
    showChoices(false, true);
    browse.focus();
  } else search.focus();
};
get("#search").oninput = filter;
get("#search").onkeydown = (e) => {
  if (e.key !== "Enter") return;
  e.preventDefault();
  items.find((b) => !b.hidden)?.click();
};
function choose(view, load = true, scroll = true) {
  const item = items.find((b) => b.dataset.view === view) || items[0];
  const url = "library.html?view=" + item.dataset.view;
  setPressed("[data-view]", item);
  get("#current").textContent = item.textContent;
  document.title = item.textContent + " — Artless System";
  frame.title = item.textContent + " preview";
  if (load && frame.getAttribute("src") !== url) {
    frame.setAttribute("aria-busy", "true");
    frame.src = url;
  }
  search.value = "";
  filter();
  const focusBack =
    compactCatalogue.matches && choices.contains(document.activeElement);
  showChoices(false);
  if (focusBack) browse.focus({ preventScroll: true });
  if (scroll) {
    history.replaceState(null, "", "?view=" + item.dataset.view);
    if (get("#preview").classList.contains("expanded"))
      get("#preview").scrollTop = 0;
    else
      get("#library").scrollIntoView({ block: "start", behavior: "instant" });
  }
}
items.forEach((b) => (b.onclick = () => choose(b.dataset.view)));

choose(new URLSearchParams(location.search).get("view"), true, false);
window.addEventListener("message", (e) => {
  if (e.origin !== location.origin || e.source !== frame.contentWindow) return;
  if (e.data?.type === "navigate") choose(e.data.view);
  if (
    e.data?.type === "artlesshand-size" &&
    Number.isFinite(e.data.height) &&
    e.data.height > 0 &&
    e.data.height < 30000
  )
    frame.height = Math.ceil(e.data.height);
});
const stage = get(".stage");
const scrollNote = get("#scroll-note");
// Fit the available column until the reader requests a specific viewport.
function fitPreview() {
  const width = stage.clientWidth;
  if (!width) return;
  if (!stage.dataset.size) {
    const device = width < 640 ? "phone" : width < 900 ? "tablet" : "wide";
    setPressed("[data-width]", get("[data-width=" + device + "]"));
  }
  const pixels = frame.offsetWidth;
  const readout = get("#preview-width");
  if (readout.textContent !== pixels + " px")
    readout.textContent = pixels + " px";
  const clipped = pixels > width + 1;
  scrollNote.hidden = !clipped;
  if (clipped) {
    stage.tabIndex = 0;
    stage.setAttribute("aria-describedby", "scroll-note");
  } else {
    stage.removeAttribute("tabindex");
    stage.removeAttribute("aria-describedby");
  }
}
all("[data-width]").forEach((b) => {
  b.onclick = () => {
    setPressed("[data-width]", b);
    stage.dataset.size = b.dataset.width;
    stage.scrollLeft = 0;
    fitPreview();
  };
});
const previewObserver = new ResizeObserver(fitPreview);
previewObserver.observe(stage);
previewObserver.observe(frame);
fitPreview();

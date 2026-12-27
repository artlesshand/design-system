const get = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const setPressed = (selector, active) =>
  all(selector).forEach((button) =>
    button.setAttribute("aria-pressed", String(button === active)),
  );
const menu = get("#menu");
const nav = get("#nav");
const narrowNav = matchMedia("(max-width:1090px)");
function openMenu(open, instant = false) {
  if (!instant && open === (menu.getAttribute("aria-expanded") === "true"))
    return;
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "Close" : "Menu";
  const current = nav.classList.contains("open") ? getComputedStyle(nav) : null;
  const from = current && {
    opacity: current.opacity,
    clipPath: current.clipPath === "none" ? "inset(0)" : current.clipPath,
  };
  artlessMotion.cancel(nav);
  nav.inert = narrowNav.matches && !open;
  if (instant || !narrowNav.matches) {
    nav.classList.remove("open");
    return;
  }
  nav.classList.add("open");
  const frames = [
    { opacity: 0, clipPath: "inset(0 0 100% 0)" },
    { opacity: 1, clipPath: "inset(0 0 0% 0)" },
  ];
  artlessMotion.run(
    nav,
    [from || frames[0], frames[open ? 1 : 0]],
    "change",
    () => nav.classList.toggle("open", open),
  );
}
menu.onclick = () => openMenu(menu.getAttribute("aria-expanded") !== "true");
nav.onclick = () => openMenu(false);
document.addEventListener("click", (event) => {
  if (!event.target.closest("header")) openMenu(false);
});
document.addEventListener("focusin", (event) => {
  if (
    !event.target.closest("header") ||
    (nav.contains(event.relatedTarget) &&
      !nav.contains(event.target) &&
      event.target !== menu)
  )
    openMenu(false);
});
menu.addEventListener("keydown", (event) => {
  if (
    event.key === "Tab" &&
    !event.shiftKey &&
    menu.getAttribute("aria-expanded") === "true"
  ) {
    event.preventDefault();
    nav.querySelector("a").focus();
  }
});
narrowNav.addEventListener("change", () => openMenu(false, true));
// Keep each subject on its own spread. Existing section URLs still work.
const sectionsByPage = [
  ["library"],
  ["foundations", "dna"],
  ["motion"],
  ["patterns", "documents"],
  ["illustrations"],
  ["fls"],
  ["ai"],
];
const pages = all("main > section");
const cover = get(".hero");
function showPage(initial = false) {
  const anchor = document.getElementById(location.hash.slice(1));
  const section = pages.find((node) => node.contains(anchor));
  const ids =
    sectionsByPage.find((group) => group.includes(section?.id)) ||
    sectionsByPage[0];
  const home = ids === sectionsByPage[0];
  for (const page of pages)
    page.hidden = page !== cover && !ids.includes(page.id);
  cover.hidden = !home;
  const current = get('#nav a[href="#' + ids[0] + '"]');
  const next =
    sectionsByPage[
      (sectionsByPage.indexOf(ids) + 1) % sectionsByPage.length
    ][0];
  const nextPage = get("#next-page");
  nextPage.href = "#" + next;
  nextPage.textContent = get('#nav a[href="#' + next + '"]').textContent;
  for (const link of all("#nav a")) {
    if (link === current) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  get(".skip").href = home ? "#main" : "#" + ids[0];
  document.title = home
    ? "Artless System"
    : current.textContent + " — Artless System";
  const destination = anchor && section ? anchor : cover;
  if (
    section &&
    destination.hidden === false &&
    !destination.closest("[hidden]")
  ) {
    destination.scrollIntoView({ block: "start", behavior: "instant" });
  } else if (!initial) window.scrollTo({ top: 0, behavior: "instant" });
  if (!initial) {
    destination.tabIndex = -1;
    destination.focus({ preventScroll: true });
    const title = destination.querySelector("h1, h2, h3");
    if (title && !title.closest(".section-title")) artlessMotion.enter(title);
  }
}
showPage(true);
window.addEventListener("hashchange", () => showPage());
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    openMenu(false);
    menu.focus();
  }
});
let timer;
function notice(text) {
  clearTimeout(timer);
  get("#notice").textContent = text;
  timer = setTimeout(() => (get("#notice").textContent = ""), 2300);
}
all("[data-panel]").forEach((b) => {
  b.setAttribute("aria-controls", b.dataset.panel);
  get("#" + b.dataset.panel).hidden = b.getAttribute("aria-pressed") !== "true";
  b.onclick = () => {
    if (b.getAttribute("aria-pressed") === "true") return;
    setPressed("[data-panel]", b);
    all("[data-panel]").forEach(
      (x) => (get("#" + x.dataset.panel).hidden = x !== b),
    );
    artlessMotion.enter(get("#" + b.dataset.panel));
  };
});
const palette = [
  ["Signature blue", "signature"],
  ["Ink", "ink"],
  ["Signal orange", "accent"],
  ["Surface", "surface"],
  ["Muted text", "muted"],
  ["Paper", "paper"],
];
function luminance(hex) {
  return hex
    .slice(1)
    .match(/../g)
    .map((c) => parseInt(c, 16) / 255)
    .reduce(
      (sum, v, i) =>
        sum +
        [0.2126, 0.7152, 0.0722][i] *
          (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4),
      0,
    );
}
function drawPalette() {
  const colors = getComputedStyle(document.documentElement);
  const value = (name) =>
    colors
      .getPropertyValue("--color-" + name)
      .trim()
      .toUpperCase();
  get(".swatches").replaceChildren();
  for (const [label, key] of palette) {
    const hex = value(key);
    const b = document.createElement("button");
    b.innerHTML = "<i></i><b>" + label + "</b><code>" + hex + "</code>";
    b.querySelector("i").style.backgroundColor = hex;
    b.setAttribute("aria-label", "Copy " + label + " " + hex);
    b.onclick = async () => {
      try {
        await navigator.clipboard.writeText(hex);
        notice("Copied " + hex);
      } catch {
        const r = document.createRange();
        r.selectNodeContents(b.querySelector("code"));
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(r);
        notice("Value selected for copying");
      }
    };
    get(".swatches").append(b);
  }
  const [dark, light] = [
    luminance(value("paper")),
    luminance(value("link")),
  ].sort((a, b) => a - b);
  get("#contrast").textContent =
    "Link " +
    value("link") +
    " on paper · " +
    ((light + 0.05) / (dark + 0.05)).toFixed(1) +
    ":1 contrast";
}
document.addEventListener("themechange", drawPalette);
drawPalette();
function updateSample() {
  const style = get("#tester").style;
  style.fontFamily = get("#family").value;
  style.fontWeight = get("#weight").value;
  style.fontSize = get("#size-value").value = get("#size").value + "px";
}
get(".specimen").oninput = updateSample;
updateSample();
for (const px of [4, 8, 12, 16, 24, 32, 48, 64])
  get(".scale").insertAdjacentHTML(
    "beforeend",
    '<div><i style="height:' + px + 'px"></i>' + px + "px</div>",
  );
for (const [token, example] of [
  ["fast", "Button press"],
  ["change", "Selection and disclosure"],
  ["enter", "Content entrance"],
]) {
  get(".timings").insertAdjacentHTML(
    "beforeend",
    "<article><b>" +
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--time-" + token,
        ),
      ) +
      " ms</b>" +
      example +
      '<i data-time="' +
      token +
      '"></i></article>',
  );
}
get("#replay").onclick = () => {
  const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
  get("#motion-note").textContent = reduce ? "Reduced motion is active." : "";
  if (!reduce)
    all("[data-time]").forEach((el) =>
      artlessMotion.run(
        el,
        [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
        el.dataset.time,
      ),
    );
};
get("#timing").addEventListener("toggle", (e) => {
  if (e.target.open) get("#replay").click();
});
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
const compactCatalogue = matchMedia("(max-width:900px)");
function showChoices(open, animate = false) {
  browse.setAttribute("aria-expanded", String(open));
  browse.lastElementChild.textContent = open ? "Close" : "Browse";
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
  get("#full").setAttribute(
    "aria-label",
    "Open preview of " + item.textContent,
  );
  get("#full").href = url;
  frame.title = item.textContent + " preview";
  if (load && frame.getAttribute("src") !== url) frame.src = url;
  search.value = "";
  filter();
  const focusBack =
    compactCatalogue.matches && choices.contains(document.activeElement);
  showChoices(false);
  if (focusBack) browse.focus({ preventScroll: true });
  if (scroll) {
    history.replaceState(null, "", "?view=" + item.dataset.view + "#library");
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
  const clipped = frame.offsetWidth > width + 1;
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
// Keep edited briefs in page memory only.
(() => {
  const task = get("#task"),
    promptBox = get("#prompt");
  const examples = {
    documents:
      "Typeset my attached brief as a working paper. Preserve the wording, numbers and source links. Check the page breaks in print.",
    illustration:
      "Draw a designer handing a proof to a colleague. Keep the grip and their eyelines clear. Deliver matching light and dark scenes.",
    motion:
      "Add an interruptible transition to the project accordion. Keep keyboard focus on its summary and make reduced motion instant.",
    review:
      "Review the supplied page in light and dark at 390px and 1440px. Prioritise problems that stop someone completing a task. Report findings before making changes.",
  };
  const drafts = new Map([["ui", promptBox.defaultValue]]);
  function selectSkill() {
    const kind = task.value;
    const skill = "artlesshand-" + kind;
    promptBox.value =
      drafts.get(kind) ??
      "Use $" +
        skill +
        " with https://artlesshand.github.io/design-system/DESIGN.md\n\n" +
        examples[kind];
    get("#get-skill").href = "ai/" + skill + ".zip";
  }
  task.onchange = () => {
    selectSkill();
    artlessMotion.enter(promptBox);
  };
  promptBox.oninput = () => drafts.set(task.value, promptBox.value);
  selectSkill();
  get("#copy-prompt").onclick = async () => {
    if (!promptBox.value.trim()) {
      promptBox.focus();
      notice("Write a prompt first.");
      return;
    }
    try {
      await navigator.clipboard.writeText(promptBox.value);
      notice("Prompt copied");
    } catch {
      promptBox.focus();
      promptBox.select();
      notice("Prompt selected for copying");
    }
  };
})();

// Observe the content, leaving sticky navigation and the preview controls stationary.
artlessMotion.once(
  all(
    ".dna, .section-title, .motion-lab, .examples, .paper-pair, #art-pair, .gallery, .duet .print, #ai > div",
  ),
);

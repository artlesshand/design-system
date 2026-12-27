const get = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const setPressed = (selector, active) =>
  all(selector).forEach((button) =>
    button.setAttribute("aria-pressed", String(button === active)),
  );
const menu = get("#menu");
function openMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "Close" : "Menu";
  get("#nav").classList.toggle("open", open);
}
menu.onclick = () => openMenu(menu.getAttribute("aria-expanded") !== "true");
get("#nav").onclick = () => openMenu(false);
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
  get("#" + b.dataset.panel).hidden = b.getAttribute("aria-pressed") !== "true";
  b.onclick = () => {
    setPressed("[data-panel]", b);
    all("[data-panel]").forEach(
      (x) => (get("#" + x.dataset.panel).hidden = x !== b),
    );
    if (b.dataset.panel === "timing") get("#replay").click();
  };
});
const palette = [
  ["Signature", "signature"],
  ["Ink", "ink"],
  ["Signal orange", "accent"],
  ["Surface", "surface"],
  ["Secondary", "muted"],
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
    "Link on paper · " +
    ((light + 0.05) / (dark + 0.05)).toFixed(1) +
    ":1 contrast";
}
document.addEventListener("themechange", drawPalette);
drawPalette();
get(".specimen").oninput = () => {
  const style = get("#tester").style;
  style.fontFamily = get("#family").value;
  style.fontWeight = get("#weight").value;
  style.fontSize = get("#size-value").value = get("#size").value + "px";
};
for (const px of [4, 8, 12, 16, 24, 32, 48, 64])
  get(".scale").insertAdjacentHTML(
    "beforeend",
    '<div><i style="height:' + px + 'px"></i>' + px + "px</div>",
  );
for (const [ms, example] of [
  [120, "Focus and press"],
  [200, "Selection and disclosure"],
  [280, "Content entrance"],
]) {
  get(".timings").insertAdjacentHTML(
    "beforeend",
    "<article><b>" +
      ms +
      "ms</b>" +
      example +
      '<i data-time="' +
      ms +
      '"></i></article>',
  );
}
get("#replay").onclick = () => {
  const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
  get("#motion-note").textContent = reduce ? "Reduced motion is active." : "";
  if (!reduce)
    all("[data-time]").forEach((el) =>
      el.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
        duration: Number(el.dataset.time),
        easing: "cubic-bezier(.2,.8,.2,1)",
      }),
    );
};
const entries = [
  ["Controls"],
  [
    "components",
    "Buttons & links",
    "action primary secondary disabled input message",
  ],
  ["forms", "Contact form", "email subject message validation labels"],
  [
    "fields",
    "Form controls",
    "password phone url search date time number select file upload suggestions checkbox radio range toggle switch states invalid",
  ],
  [
    "navigation",
    "Navigation",
    "header pagination breadcrumbs filters tabs accordion disclosure",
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
  ["work", "Work & metrics", "cards tags labels statistics"],
  ["type", "Type & colour", "typography palette text colours"],
  ["Templates"],
  ["home", "Homepage", "portfolio"],
  ["case", "Case study", "atlas"],
  ["document", "Document", "print paper"],
  ["audit", "Coverage", "accessibility benchmark guidelines"],
];
const catalogue = get("#catalogue"),
  frame = get("#frame");
for (const [id, label, tags] of entries) {
  if (!label) {
    const h = document.createElement("h3");
    h.textContent = id;
    catalogue.append(h);
    continue;
  }
  const b = document.createElement("button");
  b.dataset.view = id;
  b.dataset.terms = (label + " " + tags).toLowerCase();
  b.textContent = label;
  catalogue.append(b);
}
const items = all("[data-view]");
function filter() {
  const query = get("#search").value.toLowerCase().trim();
  items.forEach((b) => (b.hidden = !b.dataset.terms.includes(query)));
  let any = false;
  for (const el of [...catalogue.children].reverse()) {
    if (el.matches("h3")) {
      el.hidden = !any;
      any = false;
    } else if (!el.hidden) any = true;
  }
  get("#empty").hidden = items.some((b) => !b.hidden);
}
get("#search").oninput = filter;
get("#search").onkeydown = (e) => {
  if (e.key === "Enter") items.find((b) => !b.hidden)?.click();
};
function choose(view, load = true, scroll = true) {
  const item = items.find((b) => b.dataset.view === view) || items[0];
  const url = "library.html?view=" + item.dataset.view;
  setPressed("[data-view]", item);
  get("#current").textContent = item.textContent;
  get("#full").href = url;
  frame.title = item.textContent + " preview";
  if (load && frame.getAttribute("src") !== url) frame.src = url;
  if (scroll) {
    get("#search").value = "";
    filter();
    history.replaceState(null, "", "?view=" + item.dataset.view + "#library");
    get(".workbench").scrollIntoView({ block: "start", behavior: "instant" });
    if (innerWidth <= 900) catalogue.scrollLeft = item.offsetLeft;
  }
}
items.forEach((b) => (b.onclick = () => choose(b.dataset.view)));
all("[data-page]").forEach((b) => (b.onclick = () => choose(b.dataset.page)));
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
function size(b) {
  setPressed("[data-width]", b);
  get(".stage").dataset.size = b.dataset.width;
}
all("[data-width]").forEach((b) => (b.onclick = () => size(b)));
const compact = matchMedia("(max-width: 649px)");
const medium = matchMedia("(max-width: 900px)");
function fitPreview() {
  size(
    get(
      compact.matches
        ? "[data-width=phone]"
        : medium.matches
          ? "[data-width=tablet]"
          : "[data-width=wide]",
    ),
  );
}
fitPreview();
for (const query of [compact, medium])
  query.addEventListener("change", fitPreview);
const illustrations = [
  [
    "letterform",
    "Letterform",
    "A designer drawing a lowercase a.",
    "The angle of the pencil leads straight to the curve of the letter. One orange tab holds the sheet in place.",
  ],
  [
    "proofs",
    "Proofing",
    "A designer aligning three type proofs.",
    "A hand anchors one proof as the other moves a second sheet. Sparse white cuts describe the folds in the sleeves.",
  ],
  [
    "critique",
    "Critique",
    "Two designers discussing a poster.",
    "One person presents the idea while the other studies it. The shapes on the page carry the blue across the scene.",
  ],
];
const dialog = get("#lightbox");
for (const [id, label, alt, description] of illustrations) {
  const b = document.createElement("button");
  const img = document.createElement("img");
  img.src = "assets/" + id + ".webp";
  img.alt = alt;
  img.loading = "lazy";
  img.width = 1536;
  img.height = 1024;
  b.append(img, label);
  b.onclick = () => {
    get("#art-title").textContent = label;
    get("#art-description").textContent = description;
    get("dialog img").src = get("dialog a").href = img.src;
    get("dialog img").alt = alt;
    dialog.showModal();
  };
  get(".gallery").append(b);
}
get("#close").onclick = () => dialog.close();

// Keep edited briefs in page memory only.
(() => {
  const task = get("#task"),
    promptBox = get("#prompt");
  const examples = {
    ui: "Design a project enquiry form in light and dark. Show how a mistyped email is corrected. Check the form at 390px and 1440px.",
    documents:
      "Typeset my attached brief as a working paper. Preserve the wording, numbers and source links. Check the page breaks in print.",
    illustration:
      "Draw a designer handing a proof to a colleague. Keep the grip and their eyelines clear. Deliver matching light and dark scenes.",
    motion:
      "Add an interruptible transition to the project accordion. Keep keyboard focus on its summary and make reduced motion instant.",
    review:
      "Review the supplied page in light and dark at 390px and 1440px. Prioritise problems that stop someone completing a task. Report findings before making changes.",
  };
  const drafts = new Map();
  function selectSkill() {
    const kind = task.value;
    const skill = "artlesshand-" + kind;
    promptBox.value =
      drafts.get(kind) ??
      "Use $" +
        skill +
        " with the Artlesshand guide at https://artlesshand.github.io/design-system/DESIGN.md\n\n" +
        examples[kind];
    get("#get-skill").href = "ai/" + skill + ".zip";
  }
  task.onchange = selectSkill;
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

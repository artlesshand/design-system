// Keep each subject on its own spread. Existing section URLs still work.
const sectionsByPage = [
  ["foundations", "dna"],
  ["motion"],
  ["patterns", "documents"],
  ["illustrations"],
  ["fls"],
  ["ai"],
];
const pages = all("main > section");

function showPage(initial = false) {
  const anchor = document.getElementById(location.hash.slice(1));
  const section = pages.find((node) => node.contains(anchor));
  const ids =
    sectionsByPage.find((group) => group.includes(section?.id)) ||
    sectionsByPage[0];

  const chapter = get("#" + ids[0]);
  const changed = chapter.hidden;
  for (const page of pages) page.hidden = !ids.includes(page.id);
  if (changed && !initial) artlessMotion.refresh(chapter);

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
  get(".skip").href = "#" + ids[0];
  document.title = current.textContent + " — Artless System";
  const tab = all("[data-panel]").find(
    (button) => button.dataset.panel === anchor?.id,
  );
  const destination = anchor && section && !tab ? anchor : pages[0];
  if (tab && anchor.hidden) tab.click();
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
  }
}

window.addEventListener("hashchange", () => showPage());
let timer;
function notice(text) {
  clearTimeout(timer);
  get("#notice").textContent = text;
  timer = setTimeout(() => (get("#notice").textContent = ""), 2300);
}
const foundations = all("[data-panel]");
artlessMotion.select(foundations, foundations[0]);
foundations.forEach((b) => {
  b.setAttribute("aria-controls", b.dataset.panel);
  get("#" + b.dataset.panel).hidden = b.getAttribute("aria-pressed") !== "true";
  b.onclick = (event) => {
    if (b.getAttribute("aria-pressed") === "true") return;
    const direction = artlessMotion.select(foundations, b);
    all("[data-panel]").forEach(
      (x) => (get("#" + x.dataset.panel).hidden = x !== b),
    );
    if (event.isTrusted) {
      artlessMotion.refresh(get("#" + b.dataset.panel), "change", direction);
      history.replaceState(null, "", "#" + b.dataset.panel);
    }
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
  const size = get("#size").value;
  style.fontSize = get("#size-value").value = size + "px";
  get("#size").setAttribute("aria-valuetext", size + " pixels");
  fitSample();
}
get(".specimen").oninput = (event) => {
  updateSample();
  if (event.target.matches("select")) artlessMotion.refresh(get("#tester"));
};
// CSS field-sizing handles this natively where available. Refit on font
// and width changes in other browsers without overwriting the sample.
function fitSample() {
  const area = get("#tester");
  if (CSS.supports("field-sizing: content") || !area.clientWidth) return;
  area.style.height = "auto";
  area.style.height = area.scrollHeight + "px";
}
get("#tester").oninput = fitSample;
new ResizeObserver(fitSample).observe(get("#type .specimen"));
document.fonts.ready.then(fitSample);
updateSample();
showPage(true);
for (const px of [4, 8, 12, 16, 24, 32, 48, 64])
  get(".scale").insertAdjacentHTML(
    "beforeend",
    '<div><i style="height:' + px + 'px"></i>' + px + "px</div>",
  );
for (const [token, example] of [
  ["fast", "Colour change"],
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
// Keep edited briefs in page memory only.
(() => {
  const task = get("#task"),
    promptBox = get("#prompt");
  const examples = {
    documents:
      "Typeset my attached brief as a working paper. Preserve the wording, numbers and source links. Check the page breaks in print.",
    illustration:
      "Compose an original illustration from my brief. Choose the action and viewpoint before looking at examples. Check the grip and stance at phone size. Deliver one spacious drawing on white with a short description of the action.",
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
    artlessMotion.refresh(promptBox);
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
      confirmCopy(get("#copy-prompt"));
      notice("Prompt copied");
    } catch {
      promptBox.focus();
      promptBox.select();
      notice("Prompt selected for copying");
    }
  };
})();

const copied = new WeakMap();
function confirmCopy(button) {
  clearTimeout(copied.get(button));
  const icon = button.querySelector("svg");
  const name = button.dataset.copyIcon || "copy";
  icon.replaceWith(artlessIcons.create("check"));
  button.classList.add("copied");
  copied.set(
    button,
    setTimeout(() => {
      button.querySelector("svg").replaceWith(artlessIcons.create(name));
      button.classList.remove("copied");
    }, 1250),
  );
}
for (const name of artlessIcons.names) {
  const button = document.createElement("button");
  const svg = artlessIcons.create(name);
  const markup = new XMLSerializer().serializeToString(svg);
  const label = name.replace("-", " ");
  button.dataset.copyIcon = name;
  button.setAttribute("aria-label", "Copy " + label + " SVG");
  button.append(svg, label[0].toUpperCase() + label.slice(1));
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(markup);
      confirmCopy(button);
      notice("Copied " + label + " SVG");
    } catch {
      const source = get("#icon-source");
      source.hidden = false;
      source.value = markup;
      source.focus();
      source.select();
      notice("SVG selected for copying");
    }
  };
  get("#icon-list").append(button);
}

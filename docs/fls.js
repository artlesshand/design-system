(() => {
  const samples = [
    [
      "primary",
      "Primary",
      "Explore our games",
      "The orange edge grows from 3px to 6px.",
    ],
    ["outline", "Outline", "View services", "The outline becomes the shadow."],
    ["white", "White", "View the work", "White turns blue on hover or focus."],
    [
      "closing",
      "Closing action",
      "Get in touch",
      "On blue, white turns black.",
    ],
    ["nav", "Navigation", "Let’s talk", "The current page stays blue."],
    [
      "submit",
      "Form submit",
      "Send message",
      "The button fills the form column.",
    ],
  ];
  const states = {
    live: "Select a button for its HTML.",
    hover: "A 2px lift reveals the edge.",
    focus: "A 3px ring sits 4px outside the target.",
    pressed: "The two layers line up.",
    disabled: "Disabled buttons leave the tab order.",
  };
  const host = document.querySelector("[data-studio-controls]");
  host.innerHTML =
    '<div class="studio-tabs" role="group" aria-label="Preview button state"></div><p class="studio-explain" aria-live="polite"></p><div class="studio-samples"></div><div class="studio-inspect"><a href="assets/fls-buttons.css" download>Download button CSS</a></div>';
  const controls = host.querySelector(".studio-tabs");
  const examples = [];
  const snippets = new Map();
  const note = host.querySelector(".studio-explain");
  let state = "live";
  function inspect(button) {
    const variant = button.classList[1] || "";
    const current = button.hasAttribute("aria-current")
      ? ' aria-current="page"'
      : "";
    const submit = variant === "fls-action--submit";
    const tag = submit ? "button" : "a";
    const target = button.classList.contains("fls-action--outline")
      ? "services.html"
      : button.classList.contains("fls-action--nav") ||
          button.classList.contains("fls-action--closing")
        ? "contact.html"
        : "games.html";
    const attr = submit
      ? 'type="submit"'
      : 'href="https://fls.ae/' + target + '"';
    const markup = snippets.get(button);
    markup.textContent =
      "<" +
      tag +
      " " +
      attr +
      ' class="' +
      button.className +
      '"' +
      current +
      (button.disabled && submit ? " disabled" : "") +
      ">" +
      button.textContent +
      "</" +
      tag +
      ">";
  }
  for (const [key, label, text, copy] of samples) {
    const box = document.createElement("div");
    box.className = "studio-item";
    const def = document.createElement("div");
    def.className = "studio-ground ground-" + key;
    const b = document.createElement("button");
    b.type = "button";
    b.className =
      "fls-action" + (key === "primary" ? "" : " fls-action--" + key);
    b.textContent = text;
    def.append(b);
    const head = document.createElement("strong");
    head.textContent = label;
    const p = document.createElement("p");
    p.textContent = copy;
    box.append(def, head, p);
    if (key === "nav") {
      const current = document.createElement("button");
      current.className = "studio-current";
      current.textContent = "Show current page";
      current.setAttribute("aria-pressed", "false");
      current.onclick = () => {
        const on = !b.hasAttribute("aria-current");
        if (on) b.setAttribute("aria-current", "page");
        else b.removeAttribute("aria-current");
        current.setAttribute("aria-pressed", String(on));
        current.textContent = on ? "Clear current page" : "Show current page";
        inspect(b);
      };
      box.append(current);
    }
    const code = document.createElement("code");
    code.hidden = true;
    code.id = "studio-code-" + key;
    snippets.set(b, code);
    box.append(code);
    b.setAttribute("aria-controls", code.id);
    b.setAttribute("aria-expanded", "false");
    b.onclick = () => {
      inspect(b);
      const open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(open));
      artlessMotion.disclose(code, open);
    };
    examples.push(b);
    host.querySelector(".studio-samples").append(box);
  }
  for (const [key, copy] of Object.entries(states)) {
    const b = document.createElement("button");
    b.textContent = key[0].toUpperCase() + key.slice(1);
    b.type = "button";
    b.onclick = () => {
      if (state === key && b.hasAttribute("aria-pressed")) return;
      state = key;
      for (const other of controls.children)
        other.setAttribute("aria-pressed", String(b === other));
      for (const item of examples) {
        item.disabled = state === "disabled";
        if (state === "live") delete item.dataset.previewState;
        else item.dataset.previewState = state;
      }
      host.querySelector(".studio-current").disabled = state === "disabled";
      note.textContent = copy;
      artlessMotion.refresh(note);
      for (const item of examples)
        if (!snippets.get(item).hidden) inspect(item);
    };
    controls.append(b);
  }
  controls.firstElementChild.click();
})();

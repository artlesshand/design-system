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
    live: "Try the actions or inspect their HTML.",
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
    const submit = button.classList.contains("fls-action--submit");
    const element = document.createElement(submit ? "button" : "a");
    element.className = button.className;
    element.textContent = button.textContent;
    if (submit) {
      element.type = "submit";
      element.disabled = button.disabled;
    } else if (button.disabled) {
      // aria-disabled alone cannot prevent an anchor with an href navigating.
      element.setAttribute("role", "link");
      element.setAttribute("aria-disabled", "true");
    } else {
      const page = button.matches(".fls-action--outline")
        ? "services"
        : button.matches(".fls-action--nav,.fls-action--closing")
          ? "contact"
          : "games";
      element.href = "https://fls.ae/" + page + ".html";
    }
    if (button.hasAttribute("aria-current"))
      element.setAttribute("aria-current", "page");
    snippets.get(button).textContent = element.outerHTML;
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
    const toggle = document.createElement("button");
    toggle.className = "studio-code";
    toggle.textContent = "HTML";
    toggle.setAttribute("aria-label", label + " HTML");
    box.append(toggle, code);
    for (const trigger of [b, toggle]) {
      trigger.setAttribute("aria-controls", code.id);
      trigger.setAttribute("aria-expanded", "false");
      trigger.onclick = () => {
        inspect(b);
        const open = toggle.getAttribute("aria-expanded") !== "true";
        b.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-expanded", String(open));
        artlessMotion.disclose(code, open);
      };
    }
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

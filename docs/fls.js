(() => {
  const samples = [
    [
      "primary",
      "Primary",
      "Explore our games",
      "The orange edge moves from 3px to 6px on hover.",
    ],
    [
      "outline",
      "Outline",
      "View services",
      "The 2px outline separates into a black shadow when the face turns blue.",
    ],
    [
      "white",
      "White",
      "View the work",
      "On dark ink the face starts white. Hover or focus changes it to studio blue.",
    ],
    [
      "closing",
      "Closing action",
      "Get in touch",
      "On a blue closing panel the white face changes to black. A blue hover would lose its edge.",
    ],
    [
      "nav",
      "Navigation",
      "Let’s talk",
      "The desktop header uses 15px type. On the contact page the button stays blue.",
    ],
    [
      "submit",
      "Form submit",
      "Send message",
      "The button fills the form column.",
    ],
  ];
  const states = {
    live: "Select a button to see its HTML.",
    hover: "The button rises 2px. The edge moves to 6px.",
    focus:
      "A 3px ring sits 4px outside the rectangular target. The surface colour changes without a lift.",
    pressed: "The two layers line up while you hold the button down.",
    disabled: "Disabled buttons use 50% opacity and leave the tab order.",
  };
  const host = document.querySelector("[data-studio-controls]");
  host.innerHTML =
    '<div class="studio-tabs" role="group" aria-label="Preview button state"></div><p class="studio-explain" aria-live="polite"></p><div class="studio-samples"></div><div class="studio-inspect"><code></code><a href="assets/fls-buttons.css" download>Download button CSS</a></div>';
  const controls = host.querySelector(".studio-tabs");
  const examples = [];
  const markup = host.querySelector("code");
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
    b.onclick = () => {
      inspect(b);
      note.textContent = label + " selected. The HTML below has changed.";
    };
    examples.push(b);
    host.querySelector(".studio-samples").append(box);
  }
  for (const [key, copy] of Object.entries(states)) {
    const b = document.createElement("button");
    b.textContent = key[0].toUpperCase() + key.slice(1);
    b.type = "button";
    b.onclick = () => {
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
      inspect(examples[state === "disabled" ? 5 : 0]);
    };
    controls.append(b);
  }
  controls.firstElementChild.click();
  artlessMotion.once([host.querySelector(".studio-samples")]);
})();

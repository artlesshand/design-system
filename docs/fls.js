(() => {
  const samples = [
    [
      "primary",
      "Primary",
      "Explore our games",
      "Use once for the next step. The orange plate sits 3px down and right behind the black face.",
    ],
    [
      "outline",
      "Outline",
      "View services",
      "A second cut leans the other way. The white face sits 2px inside a black plate.",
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
      "In the header, 16px type and shorter padding save space. The current contact page keeps a blue face.",
    ],
    [
      "submit",
      "Form submit",
      "Send message",
      "The primary cut fills the form column. Keep a clear margin for its offset and focus ring.",
    ],
  ];
  const states = {
    live: "Try the buttons with a pointer, touch or keyboard. Select one to see its markup.",
    hover:
      "The face lifts 2px. The back plate shifts to 6px, leaving the label upright.",
    focus:
      "A 3px ring sits 4px outside the rectangular target. The surface colour changes without a lift.",
    pressed: "The two plates align as the button meets the page.",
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
        current.textContent = on ? "Show other pages" : "Show current page";
        inspect(b);
      };
      box.append(current);
    }
    b.onclick = () => {
      inspect(b);
      note.textContent =
        label + " selected. Its markup appears below the examples.";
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

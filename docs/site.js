const get = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const setPressed = (selector, active) =>
  all(selector).forEach((button) =>
    button.setAttribute("aria-pressed", String(button === active)),
  );
const menu = get("#menu");
const nav = get("#nav");
const narrowNav = matchMedia(
  document.body.classList.contains("landing")
    ? "(max-width:740px)"
    : "(max-width:1090px)",
);
function openMenu(open, instant = false) {
  if (!instant && open === (menu.getAttribute("aria-expanded") === "true"))
    return;
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Menu");
  nav.inert = narrowNav.matches && !open;
  nav.classList.toggle("open", open && narrowNav.matches);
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
nav.addEventListener("keydown", (event) => {
  if (
    narrowNav.matches &&
    event.key === "Tab" &&
    event.shiftKey &&
    event.target === nav.querySelector("a")
  ) {
    event.preventDefault();
    menu.focus();
  }
});
narrowNav.addEventListener("change", () => openMenu(false, true));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    openMenu(false);
    menu.focus();
  }
});

openMenu(false, true);

// Only undo inert flags owned by this layer. A preview can contain a dialog
// while the catalogue around it is already expanded.
function isolate(element) {
  const siblings = [];
  for (let node = element; node !== document.body; node = node.parentElement) {
    for (const sibling of node.parentElement.children) {
      if (
        sibling === node ||
        !(sibling instanceof HTMLElement) ||
        sibling.inert
      )
        continue;
      sibling.inert = true;
      siblings.push(sibling);
    }
  }
  return () => {
    for (const node of siblings) node.inert = false;
  };
}

// Keep the same document and iframe mounted, including unfinished form edits.
for (const toggle of all("[data-expand]")) {
  const panel = document.getElementById(toggle.getAttribute("aria-controls"));
  const frame = panel.querySelector("iframe");
  const space = document.createElement("div");
  let restoreBackground, restoreModal;
  let top = 0;
  frame?.addEventListener("preview-modal", () => {
    if (frame.contentDocument?.querySelector("dialog[open]")) {
      restoreModal ??= isolate(frame);
    } else {
      restoreModal?.();
      restoreModal = null;
    }
  });
  function expand(open) {
    if (restoreModal || open === panel.classList.contains("expanded")) return;
    const rect = panel.getBoundingClientRect();
    if (open) {
      top = window.scrollY;
      space.style.height = rect.height + "px";
      space.style.marginBlock = getComputedStyle(panel).marginBlock;
      panel.before(space);
      restoreBackground = isolate(panel);
    } else {
      restoreBackground();
      space.remove();
    }
    document.documentElement.classList.toggle("preview-open", open);
    panel.classList.toggle("expanded", open);
    toggle.title = open ? "Collapse preview" : "Expand preview";
    toggle.setAttribute("aria-label", toggle.title);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.replaceChildren(artlessIcons.create(open ? "minimize" : "maximize"));
    if (open) panel.scrollTop = 0;
    else window.scrollTo({ top, behavior: "instant" });
    artlessMotion.refresh(frame || panel);
    toggle.focus({ preventScroll: true });
  }
  toggle.onclick = () => expand(!panel.classList.contains("expanded"));
  function escape(e) {
    if (
      e.key !== "Escape" ||
      e.isComposing ||
      restoreModal ||
      (e.target.matches("input[type=search]") && e.target.value) ||
      !panel.classList.contains("expanded")
    )
      return;
    if (
      e.target.ownerDocument.querySelector(
        "dialog[open], #browse[aria-expanded=true], [data-preview]:not([hidden]) :is(#ah-menu-toggle,#ah-sheet-open)[aria-expanded=true]",
      )
    )
      return;
    e.preventDefault();
    expand(false);
  }
  document.addEventListener("keydown", escape, true);
  const bindFrame = () =>
    frame?.contentDocument?.addEventListener("keydown", escape, true);
  frame?.addEventListener("preview-ready", bindFrame);
  frame?.addEventListener("load", bindFrame);
  bindFrame();
  window.addEventListener("hashchange", () => expand(false));
}

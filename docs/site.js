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
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    openMenu(false);
    menu.focus();
  }
});

openMenu(false, true);

// Keep the same document and iframe mounted, including unfinished form edits.
for (const toggle of all("[data-expand]")) {
  const panel = document.getElementById(toggle.getAttribute("aria-controls"));
  const frame = panel.querySelector("iframe");
  const space = document.createElement("div");
  const background = [];
  let top = 0;
  function expand(open) {
    if (open === panel.classList.contains("expanded")) return;
    const rect = panel.getBoundingClientRect();
    if (open) {
      top = window.scrollY;
      space.style.height = rect.height + "px";
      space.style.marginBlock = getComputedStyle(panel).marginBlock;
      panel.before(space);
      for (
        let node = panel;
        node !== document.body;
        node = node.parentElement
      ) {
        for (const sibling of node.parentElement.children) {
          if (
            sibling !== node &&
            !sibling.inert &&
            sibling instanceof HTMLElement
          ) {
            sibling.inert = true;
            background.push(sibling);
          }
        }
      }
    } else {
      for (const element of background.splice(0)) element.inert = false;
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
    toggle.focus({ preventScroll: true });
    const inset = (n) => Math.max(0, Math.min(n, 64)) + "px";
    const mask = open
      ? "inset(" +
        inset(rect.top) +
        " " +
        inset(innerWidth - rect.right) +
        " 0 " +
        inset(rect.left) +
        ")"
      : "inset(0)";
    artlessMotion.run(
      panel,
      [
        { clipPath: mask, opacity: 0.8 },
        { clipPath: "inset(0)", opacity: 1 },
      ],
      "change",
    );
  }
  toggle.onclick = () => expand(!panel.classList.contains("expanded"));
  function escape(e) {
    if (
      e.key !== "Escape" ||
      e.isComposing ||
      !panel.classList.contains("expanded")
    )
      return;
    if (
      e.target.ownerDocument.querySelector(
        "dialog[open], [data-preview]:not([hidden]) [aria-expanded=true]",
      )
    )
      return;
    e.preventDefault();
    expand(false);
  }
  document.addEventListener("keydown", escape, true);
  const bindFrame = () =>
    frame?.contentDocument?.addEventListener("keydown", escape, true);
  frame?.addEventListener("load", bindFrame);
  bindFrame();
  window.addEventListener("hashchange", () => expand(false));
}

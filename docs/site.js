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
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    openMenu(false);
    menu.focus();
  }
});

openMenu(false, true);

(function previewRouter() {
  const get = (s) => document.querySelector(s);
  const picker = get("#preview-select");
  const embedded = parent !== window;
  const host = embedded && window.frameElement;
  let active;
  function showPreview(id, moveFocus = false) {
    const page = document.getElementById("ah-" + id);
    if (!page?.matches("[data-preview]"))
      return showPreview("components", moveFocus);
    if (active === page) return;
    if (active) {
      active.querySelector("dialog[open]")?.close();
      active.dispatchEvent(new Event("preview-leave"));
      active.hidden = true;
    }
    const changed = Boolean(active);
    active = page;
    picker.value = id;
    page.hidden = false;
    if (changed) artlessMotion.refresh(page);
    document.title =
      picker.selectedOptions[0].textContent + " — Artless System";
    if (!embedded) {
      const branded = !!page.querySelector(".ah-site-nav .ah-identity");
      get(".ah-top .ah-identity").hidden = branded;
      get("#catalogue-link").hidden = !branded;
    }
    if (moveFocus) {
      page.tabIndex = -1;
      page.focus({ preventScroll: true });
    }
    if (host) fitFrame();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }
  function fitFrame() {
    const height = Math.ceil(document.body.getBoundingClientRect().height);
    if (height && height !== Number(host.height)) host.height = height;
  }
  function navigate(view, focus = true) {
    if (host)
      host.dispatchEvent(new CustomEvent("preview-navigate", { detail: view }));
    else {
      if (active?.dataset.preview !== view)
        history.pushState(null, "", "?view=" + view);
      showPreview(view, focus);
    }
  }
  const requested = () =>
    new URLSearchParams(location.search).get("view") || "components";
  if (host) {
    window.showPreview = showPreview;
    host.dispatchEvent(new Event("preview-ready"));
    new ResizeObserver(fitFrame).observe(document.body);
  } else
    window.addEventListener("popstate", () => showPreview(requested(), true));
  if (!active) showPreview(requested());
  picker.onchange = () => navigate(picker.value, false);

  // Preserve browser actions such as Copy Link, new tab and modified clicks.
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (
      !link ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    if (link.dataset.go) {
      event.preventDefault();
      navigate(link.dataset.go);
    } else if (link.getAttribute("href")?.startsWith("#ah-")) {
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: "instant", block: "center" });
    }
  });
})();
(function previewPalette() {
  const palette = document.querySelector("#theme-inks");
  const style = getComputedStyle(document.documentElement);
  function showPalette() {
    palette.replaceChildren();
    for (const [name, key] of [
      ["Signature blue", "signature"],
      ["Ink", "ink"],
      ["Signal orange", "accent"],
      ["Surface", "surface"],
      ["Muted text", "muted"],
      ["Paper", "paper"],
    ]) {
      const hex = style
        .getPropertyValue("--color-" + key)
        .trim()
        .toUpperCase();
      const item = document.createElement("div");
      item.innerHTML =
        '<div class="ah-swatch"></div><b>' +
        name +
        '</b><div class="ah-small">' +
        hex +
        "</div>";
      item.firstChild.style.backgroundColor = hex;
      palette.append(item);
    }
  }
  document.addEventListener("themechange", showPalette);
  showPalette();
})();

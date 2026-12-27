(() => {
  const root = document.documentElement;
  const system = matchMedia("(prefers-color-scheme: dark)");
  let saved;
  try {
    saved = localStorage.getItem("ah-theme");
  } catch {}
  function apply(theme) {
    root.dataset.theme = theme || (system.matches ? "dark" : "light");
    const dark = root.dataset.theme === "dark";
    document
      .querySelectorAll(
        ":is(.feature, .lens, .gallery, #lightbox) img[src], img.work-art",
      )
      .forEach((image) => {
        const source = image.getAttribute("src");
        const next = source.replace(
          /(?:-dark)?\.webp$/,
          dark ? "-dark.webp" : ".webp",
        );
        if (next !== source) image.setAttribute("src", next);
        const download = image.closest("dialog")?.querySelector("a[download]");
        if (download) download.href = next;
      });
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.setAttribute("aria-pressed", String(dark));
      button.title = dark ? "Use light mode" : "Use dark mode";
      if (button.hasAttribute("data-text")) button.textContent = button.title;
    });
    document.dispatchEvent(new Event("themechange"));
  }
  apply(saved);
  document.addEventListener("DOMContentLoaded", () => {
    apply(saved);
    document.querySelectorAll("[data-theme-toggle]").forEach((button) =>
      button.addEventListener("click", () => {
        saved = root.dataset.theme === "dark" ? "light" : "dark";
        try {
          localStorage.setItem("ah-theme", saved);
        } catch {}
        apply(saved);
        document
          .querySelector("iframe")
          ?.contentWindow.postMessage({ theme: saved }, location.origin);
      }),
    );
  });
  system.addEventListener("change", () => apply(saved));
  window.addEventListener("storage", (e) => {
    if (e.key === "ah-theme") {
      saved = e.newValue;
      apply(saved);
    }
  });
  window.addEventListener("message", (e) => {
    if (
      e.origin === location.origin &&
      e.source === parent &&
      ["dark", "light"].includes(e.data?.theme)
    ) {
      saved = e.data.theme;
      apply(saved);
    }
  });
})();

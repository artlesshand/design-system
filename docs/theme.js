(() => {
  const root = document.documentElement;
  document.addEventListener(
    "pointerdown",
    () => {
      root.dataset.pointer = "";
    },
    true,
  );
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Tab") delete root.dataset.pointer;
    },
    true,
  );
  window.addEventListener("blur", () => {
    delete root.dataset.pointer;
  });
  const system = matchMedia("(prefers-color-scheme: dark)");
  let saved;
  try {
    saved = localStorage.getItem("ah-theme");
  } catch {
    /* Storage can be unavailable in a private tab. Keep this page usable. */
  }
  const resolve = (theme) => theme || (system.matches ? "dark" : "light");
  root.dataset.theme = resolve(saved);
  function apply(theme, initial = false) {
    const nextTheme = resolve(theme);
    if (!initial && root.dataset.theme === nextTheme) return;
    root.dataset.theme = nextTheme;
    const dark = root.dataset.theme === "dark";
    document
      .querySelectorAll(":is(.feature, .art-lead) img[src], img.work-art")
      .forEach((image) => {
        const source = image.getAttribute("src");
        const next = source.replace(
          /(?:-dark)?\.webp$/,
          dark ? "-dark.webp" : ".webp",
        );
        if (next !== source) image.setAttribute("src", next);
      });
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.setAttribute("aria-pressed", String(dark));
      button.title = dark ? "Use light mode" : "Use dark mode";
    });
    if (!initial) document.dispatchEvent(new Event("themechange"));
  }
  document.addEventListener("DOMContentLoaded", () => {
    apply(saved, true);
    document.querySelectorAll("[data-theme-toggle]").forEach((button) =>
      button.addEventListener("click", () => {
        saved = root.dataset.theme === "dark" ? "light" : "dark";
        try {
          localStorage.setItem("ah-theme", saved);
        } catch {
          /* Storage can be unavailable in a private tab. Keep this page usable. */
        }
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

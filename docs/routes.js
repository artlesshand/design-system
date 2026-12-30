(() => {
  const sections = new Set([
    "foundations",
    "dna",
    "motion",
    "patterns",
    "documents",
    "illustrations",
    "drawings",
    "fls",
    "fls-buttons",
    "fls-closing",
    "ai",
    "timing",
    "logo",
    "icons",
    "type",
    "space",
    "colour",
  ]);
  function followLegacyLink() {
    const hash = location.hash.slice(1);
    const view = new URLSearchParams(location.search).get("view");
    if (sections.has(hash)) location.replace("guide.html#" + hash);
    else if (hash === "library" || (!hash && view))
      location.replace(
        "components.html" + (view ? "?view=" + encodeURIComponent(view) : ""),
      );
  }
  followLegacyLink();
  window.addEventListener("hashchange", followLegacyLink);
})();

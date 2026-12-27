(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const cells = all("#strip img"),
    start = get("#play-strip");
  let step = 0,
    timer = null,
    paused = false;
  function panel(n) {
    step = n;
    cells.forEach((img, i) =>
      img.setAttribute("aria-hidden", String(i !== step)),
    );
    get("#panel-count").textContent = step + 1 + " of " + cells.length;
  }
  function stop(pause = false) {
    paused = pause;
    clearTimeout(timer);
    timer = null;
    artlessIcons.label(start, "play", paused ? "Resume" : "Play excerpt");
  }
  function tick() {
    panel(step + 1);
    if (step === cells.length - 1) stop();
    else timer = setTimeout(tick, 3000);
  }
  start.onclick = () => {
    if (timer) return stop(true);
    if (!paused) panel(0);
    paused = false;
    artlessIcons.label(start, "pause", "Pause");
    timer = setTimeout(tick, 3000);
  };
  get("#next-panel").onclick = () => {
    stop();
    panel((step + 1) % cells.length);
  };
  function sync() {
    if (reduced.matches) {
      stop();
    }
    start.hidden = reduced.matches;
  }
  sync();
  reduced.addEventListener("change", sync);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && timer) stop(true);
  });
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && timer) stop(true);
  }).observe(get("#strip"));
})();

(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const examples = [
    [
      "press",
      "Press & save",
      "fast",
      "The label changes as soon as you press. Watch the background change colour just after it.",
    ],
    [
      "switch",
      "Switch",
      "change",
      "Slide the thumb between two fixed positions. The margins appear as soon as the switch is on.",
    ],
    [
      "disclosure",
      "Disclosure",
      "change",
      "Open the note in place. Its heading stays put while the paper makes room for the text.",
    ],
    [
      "entrance",
      "Page entrance",
      "enter",
      "A headline rises 8px as it appears. Let it settle once, then leave it still.",
    ],
    [
      "reveal",
      "FLS entrance",
      "reveal",
      "At Fractured Light Studios (FLS), the headline rises 10px. Compare its slower arrival with the 8px page entrance.",
    ],
    [
      "panel",
      "FLS crossfade",
      "comic",
      "Both drawings occupy the same frame. One fades into the other while the surrounding page stays still.",
    ],
  ];
  const lab = get(".motion-lab"),
    css = getComputedStyle(lab);
  const duration = (token) =>
    parseFloat(css.getPropertyValue("--time-" + token));
  const easing = (token) =>
    css
      .getPropertyValue(
        token === "comic"
          ? "--ease-comic"
          : token === "reveal"
            ? "--ease-reveal"
            : "--motion-ease",
      )
      .trim();
  const save = get("#mark"),
    guides = get("#guides"),
    trigger = get("#note-trigger"),
    note = get("#note-body");
  let selected = "press",
    factor = 1,
    second = false;
  function run(el, frames, token) {
    el.getAnimations().forEach((a) => a.cancel());
    const ms = duration(token) * factor;
    if (!ms || reduced.matches) return;
    return el.animate(frames, { duration: ms, easing: easing(token) });
  }
  function reverse(b, attr) {
    const active = b.getAttribute(attr) !== "true";
    b.setAttribute(attr, String(active));
    return active;
  }
  save.onclick = () => {
    const old = getComputedStyle(save).backgroundColor;
    const active = reverse(save, "aria-pressed");
    save.textContent = active ? "Saved" : "Save proof";
    run(
      save,
      [
        { backgroundColor: old },
        { backgroundColor: getComputedStyle(save).backgroundColor },
      ],
      "fast",
    );
  };
  guides.onclick = () => {
    const on = reverse(guides, "aria-checked");
    const frames = [
      { transform: "translateX(0)" },
      { transform: "translateX(22px)" },
    ];
    run(guides.querySelector("span"), on ? frames : frames.reverse(), "change");
  };
  trigger.onclick = () => {
    const open = reverse(trigger, "aria-expanded");
    const start = note.getBoundingClientRect().height;
    note.getAnimations().forEach((a) => a.cancel());
    note.hidden = false;
    const a = run(
      note,
      [
        { height: start + "px" },
        { height: (open ? note.scrollHeight : 0) + "px" },
      ],
      "change",
    );
    const finish = () => {
      note.hidden = !open;
    };
    if (a) a.onfinish = finish;
    else finish();
  };
  const panels = all(".panel-preview img");
  function play() {
    if (selected === "press") save.click();
    else if (selected === "switch") guides.click();
    else if (selected === "disclosure") trigger.click();
    else if (selected === "panel") {
      second = !second;
      panels.forEach((p, i) => {
        const show = Number(second) === i;
        p.style.opacity = show ? 1 : 0;
        p.setAttribute("aria-hidden", String(!show));
        run(p, [{ opacity: show ? 0 : 1 }, { opacity: show ? 1 : 0 }], "comic");
      });
    } else {
      const fls = selected === "reveal";
      run(
        get('[data-demo-stage="' + selected + '"] .print-title'),
        [
          {
            opacity: fls ? 0 : 0.25,
            transform: "translateY(" + (fls ? 10 : 8) + "px)",
          },
          { opacity: 1, transform: "translateY(0)" },
        ],
        fls ? "reveal" : "enter",
      );
    }
  }
  const stillCopy = {
    press: "The label and background change together.",
    switch: "The switch and the page margins change together.",
    disclosure: "The note opens and closes in place.",
    entrance: "The headline appears in its final position.",
    reveal: "The FLS headline appears in its final position.",
    panel: "Use Next panel to switch drawings without a fade.",
  };
  function spec() {
    const [, , token, copy] = examples.find(([id]) => id === selected);
    const still = reduced.matches || !factor;
    get("#instruction").textContent = still ? stillCopy[selected] : copy;
    get("#curve").textContent = reduced.matches
      ? "Reduced motion is on."
      : still
        ? "Still preview · instant change"
        : duration(token) * factor + " ms  ·  " + easing(token);
    get("#again").disabled = still && ["entrance", "reveal"].includes(selected);
    const toggle = ["press", "switch", "disclosure"].includes(selected);
    get("#again").textContent = toggle
      ? "Toggle state"
      : selected === "panel"
        ? "Next panel"
        : "Replay";
    all("[data-speed]").forEach((b) => {
      b.disabled = reduced.matches;
      b.setAttribute(
        "aria-pressed",
        String(Number(b.dataset.speed) === (reduced.matches ? 0 : factor)),
      );
    });
  }
  examples.forEach(([id, title, token], index) => {
    const b = document.createElement("button");
    b.dataset.motion = id;
    b.innerHTML =
      "<span>" + title + "</span><small>" + duration(token) + " ms</small>";
    b.setAttribute("aria-pressed", String(!index));
    b.onclick = () => {
      selected = id;
      setPressed("[data-motion]", b);
      all("[data-demo-stage]").forEach(
        (el) => (el.hidden = el.dataset.demoStage !== id),
      );
      spec();
      play();
    };
    get(index < 3 ? "#micro" : "#transitions").append(b);
  });
  get("#again").onclick = play;
  all("[data-speed]").forEach(
    (b) =>
      (b.onclick = () => {
        factor = Number(b.dataset.speed);
        spec();
        play();
      }),
  );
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
    get("#panel-count").textContent = step + 1 + " / " + cells.length;
  }
  function stop(pause = false) {
    paused = pause;
    clearTimeout(timer);
    timer = null;
    start.textContent = paused ? "Resume" : "Play excerpt";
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
    start.textContent = "Pause";
    timer = setTimeout(tick, 3000);
  };
  get("#next-panel").onclick = () => {
    stop();
    panel((step + 1) % cells.length);
  };
  function sync() {
    if (reduced.matches) {
      stop();
      lab.getAnimations({ subtree: true }).forEach((a) => a.finish());
    }
    start.hidden = reduced.matches;
    spec();
  }
  sync();
  reduced.addEventListener("change", sync);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) stop();
  }).observe(get("#strip"));
})();

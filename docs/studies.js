(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const examples = [
    [
      "press",
      "Press & save",
      "fast",
      "The label changes as soon as you press. Colour confirms the save while the button stays in place.",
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
      "Artlesshand moves the headline up 8px as it appears. Use this once when new content arrives.",
    ],
    [
      "reveal",
      "FLS entrance",
      "reveal",
      "FLS starts 10px lower and takes 480ms to settle. Compare the same headline in the Artlesshand entrance.",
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
  function spec() {
    const [, , token, copy] = examples.find(([id]) => id === selected);
    const still = reduced.matches || !factor;
    get("#instruction").textContent = copy;
    get("#curve").textContent = reduced.matches
      ? "Reduced motion is on."
      : still
        ? "Still preview · instant change"
        : duration(token) * factor + " ms  ·  " + easing(token);
    get("#again").disabled = still && ["entrance", "reveal"].includes(selected);
    get("#again").textContent = still ? "Change state" : "Replay";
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
  const studies = [
    [
      "Silhouette",
      1,
      50,
      50,
      "The bent knee interrupts the long diagonal from shoulder to shoe. Keep that bend natural. Save the sharpest angles for the folds inside the trousers.",
    ],
    [
      "Hands",
      2.65,
      50,
      18,
      "Separate the thumb and index finger where they grip the pencil. Group the fingers behind them. A small gap at the knuckle keeps the hand legible when the drawing shrinks.",
    ],
    [
      "Fabric",
      2.35,
      60,
      72,
      "Let the blue run unbroken down the leg. A few wedges of white describe the bend at the knee and the pull at the hip. Keep the outer contour soft.",
    ],
    [
      "Face",
      3.05,
      65,
      5,
      "The eyes follow the pencil. A black wedge under the brow gives the gaze direction. Leave the cheek white and keep the hair in one dark shape.",
    ],
    [
      "Shoes",
      3.1,
      23,
      100,
      "Follow the slope of the foot from ankle to toe. Leave the instep open and cut a little white space under the arch. A single black shape is enough for the shoe.",
    ],
    [
      "Accent",
      3.25,
      20,
      0,
      "The tape holds the paper on the easel. That tiny patch of orange brings the eye back to the top of the letter.",
    ],
  ];
  studies.forEach(([label, scale, x, y, text], index) => {
    const b = document.createElement("button");
    b.textContent = label;
    b.dataset.detail = label;
    b.onclick = () => {
      setPressed("[data-detail]", b);
      const img = get(".lens img");
      img.style.transform =
        "translate(" +
        (1 - scale) * x +
        "%," +
        (1 - scale) * y +
        "%) scale(" +
        scale +
        ")";
      get("#detail-text").textContent = text;
    };
    get("#details-list").append(b);
    if (!index) b.click();
  });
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

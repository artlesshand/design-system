(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const examples = [
    [
      "press",
      "Press & save",
      "fast",
      "The label changes first. The fill follows.",
    ],
    [
      "checkbox",
      "Checkbox",
      "change",
      "The circle fills as the check appears. Tap again to clear it.",
    ],
    ["switch", "Switch", "change", "The margins appear as the switch moves."],
    [
      "disclosure",
      "Disclosure",
      "change",
      "The heading stays in place as the note opens below it.",
    ],
    ["entrance", "Page entrance", "enter", "The headline rises 4px."],
    [
      "reveal",
      "FLS entrance",
      "reveal",
      "The studio headline rises 10px, more slowly.",
    ],
    [
      "panel",
      "FLS crossfade",
      "comic",
      "The drawing changes while the frame stays still.",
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
    const start = getComputedStyle(guides.querySelector("span")).transform;
    const on = reverse(guides, "aria-checked");
    const thumb = guides.querySelector("span");
    run(
      thumb,
      [
        { transform: start },
        { transform: on ? "translateX(22px)" : "translateX(0)" },
      ],
      "change",
    );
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
    else if (selected === "checkbox")
      get('[data-demo-stage="checkbox"] input').click();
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
            opacity: fls ? 0 : 0.7,
            transform: "translateY(" + (fls ? 10 : 4) + "px)",
          },
          { opacity: 1, transform: "translateY(0)" },
        ],
        fls ? "reveal" : "enter",
      );
    }
  }
  const stillCopy = {
    press: "The label and background change together.",
    checkbox: "The check appears as soon as you select it.",
    switch: "The switch and the page margins change together.",
    disclosure: "The note opens and closes in place.",
    entrance: "The headline appears in its final position.",
    reveal: "The FLS headline appears in its final position.",
    panel: "Use Next panel to switch drawings without a fade.",
  };
  function spec() {
    const [, , token, copy] = examples.find(([id]) => id === selected);
    const still = reduced.matches || !factor;
    for (const token of ["change", "fast"]) {
      get(".motion-viewport").style.setProperty(
        "--motion-" + token,
        (still ? 0 : duration(token) * factor) + "ms",
      );
    }
    get("#instruction").textContent = still ? stillCopy[selected] : copy;
    get("#curve").textContent = reduced.matches
      ? "Reduced motion is on."
      : still
        ? "Still preview · instant change"
        : duration(token) * factor + " ms  ·  " + easing(token);
    get("#again").disabled = still && ["entrance", "reveal"].includes(selected);
    const toggle = ["press", "checkbox", "switch", "disclosure"].includes(
      selected,
    );
    get("#again").hidden = toggle;
    artlessIcons.label(
      get("#again"),
      selected === "panel" ? "next" : "replay",
      selected === "panel" ? "Next panel" : "Replay",
    );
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
      if (!get("#again").hidden) play();
    };
    get(["change", "fast"].includes(token) ? "#micro" : "#transitions").append(
      b,
    );
  });
  get("#again").onclick = play;
  all("[data-speed]").forEach(
    (b) =>
      (b.onclick = () => {
        factor = Number(b.dataset.speed);
        spec();
        if (!get("#again").hidden) play();
      }),
  );
  function sync() {
    if (reduced.matches)
      lab.getAnimations({ subtree: true }).forEach((a) => a.finish());
    spec();
  }
  sync();
  reduced.addEventListener("change", sync);
})();

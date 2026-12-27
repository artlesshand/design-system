// Keep content visible without JavaScript. Only animate a change as it happens.
const artlessMotion = (() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const style = getComputedStyle(document.documentElement);
  const active = new Map();
  const goals = new WeakMap();
  const prop = (key) => style.getPropertyValue("--" + key).trim();
  function cancel(node) {
    active.get(node)?.cancel();
    active.delete(node);
  }
  function run(node, frames, token = "change", done) {
    cancel(node);
    const duration = parseFloat(prop("motion-" + token));
    if (reduced.matches || !duration || !node.animate) {
      done?.();
      return;
    }
    const animation = node.animate(frames, {
      duration,
      easing: prop(token === "reveal" ? "ease-reveal" : "motion-ease"),
    });
    active.set(node, animation);
    animation.onfinish = () => {
      if (active.get(node) !== animation) return;
      active.delete(node);
      done?.();
    };
  }
  // Content is already current. Never delay a new value, move focus or restart
  // a page entrance to acknowledge a local change.
  function refresh(node, token = "change") {
    if (reduced.matches || !node.getClientRects().length) return;
    const opacity = active.has(node) ? getComputedStyle(node).opacity : 0.64;
    run(node, [{ opacity }, { opacity: 1 }], token);
  }
  // Reuse keyed rows. Measure before cancelling so a rapid reversal continues
  // from the positions the reader can actually see.
  function reorder(list, next) {
    const animate = !reduced.matches && list.getClientRects().length;
    const previous = new Map();
    if (animate) {
      for (const row of list.children)
        previous.set(row, row.getBoundingClientRect().top);
      for (const row of previous.keys()) cancel(row);
    }
    list.replaceChildren(...next);
    if (!animate) return;
    const offsets = next.map(
      (row) => previous.get(row) - row.getBoundingClientRect().top,
    );
    next.forEach((row, i) => {
      const dy = offsets[i];
      if (!previous.has(row)) refresh(row);
      else if (Math.abs(dy) > 0.5)
        run(row, [
          { transform: "translateY(" + dy + "px)" },
          { transform: "translateY(0)" },
        ]);
    });
  }
  function enter(node, studio = false, { fade = true } = {}) {
    run(
      node,
      [
        {
          opacity: !fade ? 1 : studio ? 0 : 0.7,
          transform: studio ? "translateY(10px)" : "translateY(4px)",
        },
        { opacity: 1, transform: "translateY(0)" },
      ],
      studio ? "reveal" : "enter",
    );
  }
  function once(nodes, options) {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        enter(entry.target, entry.target.matches(".studio"), options);
      }
    });
    nodes.forEach((node) => observer.observe(node));
  }
  // Measure both natural heights. A second click starts at the visible height.
  function disclose(node, open, animate = true) {
    const native = node.tagName === "DETAILS";
    const display = (on) => {
      if (native) node.open = on;
      else node.hidden = !on;
    };
    const motion = animate && !reduced.matches;
    const start = motion ? node.getBoundingClientRect().height : 0;
    cancel(node);
    goals.delete(node);
    if (native) delete node.dataset.closing;
    node.style.overflow = "";
    display(open);
    if (!motion) return;
    const end = node.getBoundingClientRect().height;
    if (Math.abs(end - start) < 1) return;
    display(true);
    if (native && !open) node.dataset.closing = "";
    goals.set(node, open);
    node.style.overflow = "hidden";
    run(
      node,
      [{ height: start + "px" }, { height: end + "px" }],
      "change",
      () => {
        goals.delete(node);
        if (native) delete node.dataset.closing;
        display(open);
        node.style.overflow = "";
      },
    );
  }
  document.addEventListener("click", (e) => {
    const details = e.target.closest("summary")?.parentElement;
    if (
      !details ||
      details.tagName !== "DETAILS" ||
      e.defaultPrevented ||
      e.target.closest("a,button,input")
    )
      return;
    e.preventDefault();
    disclose(details, !(goals.get(details) ?? details.open));
  });
  reduced.addEventListener("change", () => {
    if (reduced.matches)
      for (const animation of active.values()) animation.finish();
  });
  return { run, enter, once, refresh, reorder, disclose, cancel };
})();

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
  // Keep text fully legible. Page through adjacent results horizontally,
  // and lift a local replacement into place when it has no direction.
  function refresh(node, token = "change", direction = 0) {
    if (reduced.matches || !node.getClientRects().length) return;
    const offset =
      token === "fast" ? prop("travel-field") : prop("travel-feedback");
    const start = direction
      ? "translateX(" + (direction < 0 ? "-" : "") + prop("travel-page") + ")"
      : "translateY(" + offset + ")";
    const from = active.has(node) ? getComputedStyle(node).transform : start;
    run(node, [{ transform: from }, { transform: "none" }], token);
  }

  // A single ink mark belongs to the current control. Measure its visible
  // position before reparenting, including a partially completed journey.
  function select(buttons, next, attribute = "aria-pressed") {
    const group = Array.from(buttons);
    const current = attribute === "aria-current" ? "page" : "true";
    const previous = group.find((b) => b.getAttribute(attribute) === current);
    const direction = previous
      ? Math.sign(group.indexOf(next) - group.indexOf(previous))
      : 0;
    const mark =
      previous?.querySelector(".ah-selection") ||
      document.createElement("span");
    if (previous === next && mark.isConnected) return 0;
    const origin =
      !reduced.matches && mark.getClientRects().length
        ? mark.getBoundingClientRect()
        : null;
    cancel(mark);
    for (const button of group) {
      if (attribute === "aria-current") {
        if (button === next) button.setAttribute(attribute, "page");
        else button.removeAttribute(attribute);
      } else button.setAttribute(attribute, String(button === next));
    }
    mark.className = "ah-selection";
    mark.setAttribute("aria-hidden", "true");
    next.append(mark);
    if (origin && mark.getClientRects().length) {
      const end = mark.getBoundingClientRect();
      const dx = origin.left - end.left;
      const dy = origin.top - end.top;
      // A wrapped row should never sweep through the labels above it.
      run(mark, [
        {
          transform: Math.abs(dy) > 1 ? "scale(0)" : "translateX(" + dx + "px)",
        },
        { transform: "none" },
      ]);
    }
    return direction;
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
          transform: studio
            ? "translateY(10px)"
            : "translateY(" + prop("travel-enter") + ")",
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
  return { run, enter, once, refresh, select, reorder, disclose, cancel };
})();

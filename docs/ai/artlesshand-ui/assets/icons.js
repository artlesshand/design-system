// Adapted from Lucide Animated. See icons-LICENSE.txt. Load after the markup.
const artlessIcons = (() => {
  const shapes = {
    maximize: [
      "M8 3H5a2 2 0 0 0-2 2v3",
      "M21 8V5a2 2 0 0 0-2-2h-3",
      "M3 16v3a2 2 0 0 0 2 2h3",
      "M16 21h3a2 2 0 0 0 2-2v-3",
    ],
    minimize: [
      "M8 3v3a2 2 0 0 1-2 2H3",
      "M21 8h-3a2 2 0 0 1-2-2V3",
      "M3 16h3a2 2 0 0 1 2 2v3",
      "M16 21v-3a2 2 0 0 1 2-2h3",
    ],
    monitor: [
      "M4 3h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V5q0-2 2-2Z",
      "M12 17v4M8 21h8",
    ],
    tablet: ["M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2Z", "M11 18h2"],
    phone: ["M8 2h8q2 0 2 2v16q0 2-2 2H8q-2 0-2-2V4q0-2 2-2Z", "M12 18h.01"],
    menu: ["M4 6h16", "M4 12h16", "M4 18h16"],
    close: ["M18 6 6 18", "m6 6 12 12"],
    moon: ["M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"],
    sun: [
      "M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
      "M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42",
    ],
    down: ["m6 9 6 6 6-6"],
    previous: ["m15 18-6-6 6-6"],
    next: ["m9 18 6-6-6-6"],
    sort: ["m5 12 7-7 7 7", "M12 19V5"],
    timer: [
      "M20 14a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM10 2h4M18 8l2-2",
      "M12 14V9",
    ],
    play: ["M6 3 20 12 6 21Z"],
    pause: ["M6 4h4v16H6z", "M14 4h4v16h-4z"],
    replay: ["M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", "M3 3v5h5"],
    download: [
      "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
      "M7 10l5 5 5-5M12 15V3",
    ],
    copy: [
      "M10 8h10q2 0 2 2v10q0 2-2 2H10q-2 0-2-2V10q0-2 2-2Z",
      "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
    ],
    check: ["M4 12 9 17L20 6"],
    eye: [
      "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0Z",
      "M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
    ],
    "eye-off": [
      "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49M14.084 14.158a3 3 0 0 1-4.242-4.242M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      "m2 2 20 20",
    ],
  };
  function create(name) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    for (const [attr, value] of Object.entries({
      class: "ah-icon",
      "data-icon": name,
      viewBox: "0 0 24 24",
      width: 20,
      height: 20,
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 1.8,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
      focusable: "false",
    }))
      svg.setAttribute(attr, value);
    for (const d of shapes[name]) {
      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", d);
      svg.append(path);
    }
    return svg;
  }
  function label(button, name, text) {
    button.replaceChildren(create(name), document.createTextNode(text));
  }
  document
    .querySelectorAll("span[data-icon]")
    .forEach((node) => node.replaceWith(create(node.dataset.icon)));
  return { create, label, names: Object.keys(shapes) };
})();

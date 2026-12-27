// Run with node scripts/test_motion.cjs. The fake clock completes individual
// animations out of order to expose stale callbacks and preference changes.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const assets = __dirname + "/../docs/assets/";
const css = fs.readFileSync(assets + "tokens.css", "utf8");
const vars = new Map(
  [...css.split("@media")[0].matchAll(/(--[\w-]+):\s*([^;]+)/g)].map(
    ([, key, value]) => [key, value],
  ),
);
const getPropertyValue = (key) =>
  vars.get(key).replace(/var\(([^)]+)\)/, (_, name) => vars.get(name));
const preference = {
  matches: false,
  addEventListener(_, callback) {
    this.change = callback;
  },
};
const document = {
  addEventListener(_, handler) {
    this.click = handler;
  },
};
const motion = vm.runInNewContext(
  fs.readFileSync(assets + "motion.js", "utf8") + "\nartlessMotion;",
  {
    matchMedia: () => preference,
    document,
    getComputedStyle: () => ({
      getPropertyValue,
      transform: "translateY(1px)",
    }),
  },
);
const timeline = [];
const details = {
  tagName: "DETAILS",
  dataset: {},
  style: {},
  open: false,
  getBoundingClientRect() {
    return { height: this.visible ?? (this.open ? 220 : 48) };
  },
  animate(frames, options) {
    const a = {
      frames,
      ...options,
      cancel() {
        this.cancelled = true;
        details.visible = undefined;
      },
      finish() {
        this.onfinish();
      },
    };
    timeline.push(a);
    return a;
  },
};
const click = () =>
  document.click({
    target: {
      closest: (s) => (s === "summary" ? { parentElement: details } : null),
    },
    preventDefault() {},
  });
motion.enter(details);
assert.equal(timeline.at(-1).duration, 220);
assert.equal(timeline.at(-1).frames[0].opacity, 0.7);
motion.enter(details, false, { fade: false });
const rise = timeline.at(-1);
assert.equal(rise.duration, 220);
assert(rise.frames.every((frame) => frame.opacity === 1));
assert.equal(rise.frames[0].transform, "translateY(12px)");
motion.enter(details, true);
assert.equal(timeline.at(-1).duration, 480);
click();
const start = timeline.at(-1);
assert.equal(start.duration, 180);
details.visible = 137;
click();
const reverse = timeline.at(-1);
assert.equal(details.dataset.closing, "");
assert.equal(reverse.frames[0].height, "137px");
assert.equal(reverse.frames[1].height, "48px");
assert(start.cancelled);
details.visible = 88;
click();
reverse.finish();
assert.equal(details.dataset.closing, undefined);
assert(details.open);
preference.matches = true;
preference.change();
assert.equal(details.style.overflow, "");
const count = timeline.length;
click();
assert(!details.open);
motion.enter(details);
assert.equal(count, timeline.length);
preference.matches = false;
preference.change();
click();
assert.equal(count + 1, timeline.length);
timeline.at(-1).finish();
assert(details.open);
const list = {
  children: [],
  getClientRects() {
    return [{}];
  },
  replaceChildren(...rows) {
    this.children = rows;
  },
};
function makeRow() {
  return {
    getClientRects: list.getClientRects,
    getBoundingClientRect() {
      return { top: this.visibleTop ?? list.children.indexOf(this) * 60 };
    },
    animate(frames, options) {
      const a = details.animate(frames, options);
      const cancel = a.cancel.bind(a);
      a.cancel = () => {
        delete this.visibleTop;
        cancel();
      };
      return a;
    },
  };
}
const atlas = makeRow(),
  crox = makeRow();
list.replaceChildren(atlas, crox);
motion.reorder(list, [crox, atlas]);
const down = timeline.at(-1);
assert.equal(down.frames[0].transform, "translateY(-60px)");
assert.equal(down.duration, 180);
atlas.visibleTop = 24;
crox.visibleTop = 36;
motion.reorder(list, [atlas, crox]);
assert(down.cancelled);
assert.equal(timeline.at(-2).frames[0].transform, "translateY(24px)");
assert.equal(timeline.at(-1).frames[0].transform, "translateY(-24px)");
down.finish();
const stationaryCount = timeline.length;
motion.reorder(list, [atlas, crox]);
assert.equal(timeline.length, stationaryCount);
motion.refresh(atlas, "fast");
const flash = timeline.at(-1);
assert.equal(flash.duration, 100);
motion.refresh(atlas);
assert(flash.cancelled);
assert.equal(flash.frames[0].transform, "translateY(3px)");
assert.equal(timeline.at(-1).frames[0].transform, "translateY(1px)");
timeline.at(-1).finish();
motion.refresh(atlas, "change", -1);
assert.equal(timeline.at(-1).frames[0].transform, "translateX(-24px)");
assert.equal(timeline.at(-1).frames[1].transform, "none");
const beforeReduce = timeline.length;
preference.matches = true;
preference.change();
motion.refresh(atlas);
motion.reorder(list, [crox, atlas]);
assert.equal(timeline.length, beforeReduce);
assert.equal(list.children[0], crox);
preference.matches = false;
preference.change();
motion.refresh({ getClientRects: () => [] });
assert.equal(timeline.length, beforeReduce);
console.log(
  "Press, refresh, interrupted sorting, disclosure, reduced motion and re-entry passed.",
);

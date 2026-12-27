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
    getComputedStyle: () => ({ getPropertyValue }),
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
assert.equal(timeline.at(-1).duration, 180);
motion.enter(details, true);
assert.equal(timeline.at(-1).duration, 480);
click();
const start = timeline.at(-1);
assert.equal(start.duration, 140);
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
console.log(
  "Motion timings, interruption, stale completion, reduced motion and re-entry passed.",
);

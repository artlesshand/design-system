---
name: artlesshand-motion
description: Implement or review Artless System and FLS animations, micro-interactions and transitions, including interruptible keyboard, touch and reduced-motion states.
---

# Artless System motion

Find the state change first. Read the motion section of [DESIGN.md](references/DESIGN.md) and use the motion properties in [tokens.css](assets/tokens.css). Compare [the live studies](https://artlesshand.github.io/design-system/guide.html#motion). For a static brief, deliver specifications only.

| Trigger | Visible response | Duration |
| --- | --- | --- |
| Press | Immediate label or selection, fill changes in place | 120ms |
| Switch or disclosure | One thumb travels between endpoints or the content grows below a stationary summary | 200ms |
| Artless System entrance | Opacity 0.25 to 1, translateY from 8px to zero | 280ms |
| FLS action | [Studio buttons](assets/fls-buttons.css) change face colour while the lower layer shifts beneath the label | 160ms face, 240ms edge |
| FLS entrance | Opacity 0 to 1, translateY from 10px to zero | 480ms |
| FLS panel change | Crossfade two aligned, decoded scenes inside a fixed-size frame | 420ms |

Use the CSS easing paired with each duration. The [showcase implementation](assets/motion.js) demonstrates single entrances and interruptible disclosures. Load it after the tokens in a standalone HTML page. It handles native summary clicks across the page, so check for an existing handler before integrating it. For a disclosure, measure the current rendered height on reversal, cancel any older animation, animate to the new height and restore automatic sizing. Ensure a stale completion handler cannot hide reopened content. Preserve focus on the trigger. Use native keyboard behaviour where possible.

Respect reduced motion in CSS and script. On a preference change finish active animations and clear timers. Keep manual panel controls available. Pause a playing sequence when offscreen or hidden. Show results and errors immediately.

Test rapid reversals, keyboard activation, Escape, touch, live preference changes and re-entry. Compare at normal speed and quarter speed. Report timing and any device checks that remain untested.

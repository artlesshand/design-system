---
name: artlesshand-motion
description: Implement or review Artless System and FLS animations, micro-interactions and transitions, including interruptible keyboard, touch and reduced-motion states.
---

# Artless System motion

Find the state change first. Read the motion section of [DESIGN.md](references/DESIGN.md) and use the motion properties in [tokens.css](assets/tokens.css). Compare [the live studies](https://artlesshand.github.io/design-system/guide.html#motion). For a static brief, deliver specifications only.

| Trigger | Visible response | Duration |
| --- | --- | --- |
| Button or link | Reveal the blue primary fill from the left in 180ms. Keep the label steady until press, then lower it 2px inside a fixed target. | Press immediately, settle small colour changes in 100ms and movement in 180ms |
| Field focus or validation | Tint the field and lift the label 3px. Show the focus ring immediately. A correction rises 10px. | 180ms |
| Selection or pagination | The square travels to the new label. Results travel 24px from that side, or 16px below 480px wide. | 180ms |
| Message, preview or dialog | Lift a message or replacement by 10px and a dialog by 12px. Keep reading text at full contrast. | 180ms |
| Switch or disclosure | One thumb travels between endpoints or the content grows below a stationary summary | 180ms |
| Artless System entrance | Rise 12px. Fade illustrations from 0.7 to 1. Keep reading text at full opacity | 220ms |
| FLS action | [Studio buttons](assets/fls-buttons.css) change face colour while the lower layer shifts beneath the label | 160ms face with fixed label colour, 240ms edge |
| FLS entrance | Opacity 0 to 1, translateY from 10px to zero | 480ms |
| FLS panel change | Crossfade two aligned, decoded scenes inside a fixed-size frame | 420ms |

Load [interaction styles](assets/motion.css) with the tokens. Use [native choices](assets/choices.css) inside an `ah-choice` label. The check reveals in 180ms and a mixed group shows a bar. Test both selection and clearing.

For related buttons, initialise `artlessMotion.select(buttons, current)` with the current button. On activation pass the chosen button instead. Use the optional third argument `"aria-current"` for page numbers. Apply the returned direction with `artlessMotion.refresh(results, "change", direction)`. The marker belongs to the selected control. It scales in place across wrapped rows.

Use `artlessMotion.refresh(node)` after replacing a preview or feedback message. Keep typing and focus immediate. Pass existing row elements in their new order to `artlessMotion.reorder(list, rows)`. Animate only changed positions. Keep drafts and selection through each update.

Use the CSS easing paired with each duration. The [showcase implementation](assets/motion.js) demonstrates single entrances and interruptible disclosures. Load it after the tokens in a standalone HTML page. It handles native summary clicks across the page, so check for an existing handler before integrating it. For a disclosure, measure the current rendered height on reversal, cancel any older animation, animate to the new height and restore automatic sizing. Ensure a stale completion handler cannot hide reopened content. Preserve focus on the trigger. Use native keyboard behaviour where possible.

When a colour change swaps the light and dark surfaces, switch the label and face in the same frame. Animate the edge separately. Sample the label contrast throughout a rapid reversal.

Respect reduced motion in CSS and script. On a preference change finish active animations and clear timers. Keep manual panel controls available. Pause a playing sequence when offscreen or hidden. Show results and errors immediately.

Test rapid reversals, keyboard activation, Escape, touch, live preference changes and re-entry. Compare at normal speed and with the Quarter speed timer in [Components](https://artlesshand.github.io/design-system/components.html?view=navigation). Use the same tokens for both CSS and script. Use the normal speed first. The speed setting applies to the preview only and yields to reduced motion. Report timing and any device checks that remain untested.

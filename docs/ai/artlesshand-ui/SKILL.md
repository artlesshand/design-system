---
name: artlesshand-ui
description: Build or restyle responsive Artless System or Fractured Light Studios interfaces, forms, navigation, product flows and editorial web pages. Use when the brief names this design system or one of its brands.
---

# Artless System interfaces

Identify the product, the decision on the page and the existing implementation. Reuse the host components and routes. Follow the [design guide](references/DESIGN.md) and map [tokens.css](assets/tokens.css) into the project’s theme layer. In a standalone HTML file, include the variables locally. Set `data-theme="dark"` on the root for dark mode.

Pair the original [hand](assets/hand.svg) with [Farzan Balkani’s handwritten name](assets/farzan-balkani.svg) using the [identity styles](assets/identity.css). Use these two images alone in the logo. Render both in signature blue on white and both in white on dark backgrounds. The [original PNG](assets/artlesshand.png) is the source for the hand SVG. Keep Artless System as the page title. Keep the host brand on client projects.

## Build from a real task

- Write a descriptive heading. Drop numbered chapter tags and slash-separated labels that repeat it.

- Choose the dominant action first. Set the title in Roboto Serif 500 and body in Open Sans. Separate sections with space. Keep the secondary action quiet. An explicit FLS brief uses Raleway and the studio inks. Keep the label upright.
- Use semantic colour pairs. A primary button uses ink as its fill and paper as text. Use white text on signature blue for hover. Link text and focus use the theme’s link token. Reserve orange for a tiny detail.
- Start a form with the label, then the input, hint and recoverable error. Use native types, 16px text, 56px minimum height, square corners, a paper background and a 1px boundary on all sides. Set the persistent label in Roboto Serif at 17px. Use an inset 2px focus outline and keep switches square. Use autocomplete where appropriate. Keep visible input values after errors. A demo should explain what is stored or sent. A review step should show the actual draft.
- For data, start from the narrowest screen where each column still makes sense. Switch to named row values before clipping. Keep the same keys, units, sorting and selection. For navigation, mark the active page, expose expansion state, close on Escape and return focus.
- A press takes 120ms, selection takes 200ms and a single entrance takes 280ms. Respect reduced motion and make focus immediate.

For FLS load the [studio buttons](assets/fls-buttons.css) with Raleway 700. Put `fls-action` on a button or a link. Add one modifier as needed, e.g. `class="fls-action fls-action--outline"`. Use `--white` on black, `--closing` on blue, `--nav` with aria-current on the active page and `--submit` for a full-width form action. Keep the cut edges on the two background layers and leave the type level.

Open the nearest [component example](https://artlesshand.github.io/design-system/components.html) when useful. Exercise the primary flow, an error and recovery with keyboard and touch-sized controls. Verify both themes at 320px and a wide desktop width. Report what actually ran.

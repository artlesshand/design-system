---
name: artlesshand-ui
description: Build or restyle responsive Artless System or Fractured Light Studios interfaces, forms, navigation, product flows and editorial web pages. Use when the brief names this design system or one of its brands.
---

# Artless System interfaces

Identify the product, the decision on the page and the existing implementation. Reuse the host components and routes. Follow the [design guide](references/DESIGN.md) and map [tokens.css](assets/tokens.css) into the project’s theme layer. In a standalone HTML file, include the variables locally. Set `data-theme="dark"` on the root for dark mode.

Use [Farzan Balkani’s handwritten name](assets/farzan-balkani.svg) alone as the logo. The [identity styles](assets/identity.css) render it in signature blue on light backgrounds and white on dark backgrounds. Preserve the original proportions. Keep Artless System as the page title. Keep the host brand on client projects.

## Build from a real task

- Write a descriptive heading. Drop numbered chapter tags and slash-separated labels that repeat it.

- Choose the dominant action first. Set the title in Roboto Serif 500 and body in Open Sans. Separate sections with space. Give secondary actions a light tint and link-coloured text. An explicit FLS brief uses Raleway and the studio inks. Keep the label upright.
- Use semantic colour pairs. A primary button uses ink as its fill and paper as text. Use white text on signature blue for hover. Link text and focus use the theme’s link token. Reserve orange for a tiny detail.
- Load the [field styles](assets/fields.css). Start a form with the label, then the input, hint and recoverable error. Use native types, 16px text, 56px minimum height, square corners, the field fill and no resting border. Set the persistent label in Roboto Serif at 17px. Tint the active field, highlight its label and add an inset 2px ring for keyboard focus. Retain high-contrast boundaries. Pair the error fill with a correction below the input. Keep switches square. Use autocomplete where appropriate. Keep visible input values after errors. Put changing help and errors outside the label. Mask a revealed password on exit. Let people remove one attachment without clearing the form. A demo should explain what is stored or sent. A review step should show the actual draft.
- Load [choice styles](assets/choices.css) for native checkboxes and radios inside an `ah-choice` label. Use a 20px box with 5px corners for checkboxes and a 20px circle for radio buttons. Preserve these shapes in every state. A check marks selection, a bar marks a partial group and a central dot marks the selected radio. Keep the label clickable.
- For data, start from the narrowest screen where each column still makes sense. Group rows with alignment and spacing. Omit decorative dividers. Switch to named row values before clipping. Preserve keys and units through sorting. Clear selections hidden by filters. Disable bulk actions for an empty selection. For navigation, mark the active page, expose expansion state, close on Escape and return focus.
- Load [local SVGs](assets/icons.js) after the markup and include the [icon styles](assets/icons.css) and [licences](assets/icons-LICENSE.txt). Put `<span data-icon="down"></span>` in a disclosure. Use 20px icons inside 44px controls. Name icon-only buttons. Keep text symbols out of controls.
- Include [interaction styles](assets/motion.css) and [motion helpers](assets/motion.js). Respond immediately to press, selection and validation. Preserve form edits and focus. Use one local state change for feedback and keep it visible with reduced motion.
- On a phone, use the available width. Omit viewport controls. Show only presets that fit on larger screens. Keep the same example mounted when the user changes its width.
- Press immediately. Release colour in 100ms, settle labels and selections in 180ms and use 220ms for one entrance. Follow the interaction table in DESIGN.md. Use the native checkbox with `class="ah-switch"` and `role="switch"` for a sliding thumb. Respect reduced motion and make focus immediate.

For FLS load the [studio buttons](assets/fls-buttons.css) with Raleway 700. Put `fls-action` on a button or a link. Add one modifier as needed, e.g. `class="fls-action fls-action--outline"`. Use `--white` on black, `--closing` on blue, `--nav` with aria-current on the active page and `--submit` for a full-width form action. Remove the destination from an unavailable link and mark it aria-disabled. Keep the cut edges on the two background layers and leave the type level.

For a single FLS closing invitation load [the section styles](assets/fls-closing.css). Use the [illustrated closing layout](references/DESIGN.md#fls-illustrated-closing-section) and [F2, Archive boxes](https://artlesshand.github.io/design-system/assets/illustrations/F2-archive-boxes.webp) for scale. For F2 alone, add `fls-closing__art--archive` to mask the surrounding paper on studio blue. In `.fls-closing > .fls-closing__inner`, put `.fls-closing__copy` before `img.fls-closing__art`. Inside the copy use `__kicker`, `__title`, `__intro` with the same prefix and one `fls-action fls-action--closing` link to the real next step. Keep the question, paragraph and action aligned. Check the open blue space at desktop size and the complete drawing below the action on phones.

Open the nearest [component example](https://artlesshand.github.io/design-system/components.html) when useful. Exercise the primary flow, an error and recovery with keyboard and touch-sized controls. Verify both themes at 320px and a wide desktop width. Report what actually ran.

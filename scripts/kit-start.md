# Use Artless System in another project

1. Place `DESIGN.md` at the project root or attach it with a brief. If the project already has a design guide, keep both and tell the agent which applies.
2. For Codex, copy the desired folders from `skills/` into the project’s `.agents/skills/` directory. Keep each folder intact. Start a fresh session if the new skills do not appear. In other tools, attach the relevant SKILL.md and its references.
3. Include `assets/tokens.css` and `assets/fonts.css` for web work. Load `assets/fields.css` for forms and `assets/choices.css` for checkboxes and radios. Keep the font files and licences in `assets/fonts/`. Set `data-theme="dark"` on the root for dark mode. The JSON file mirrors the guide’s design tokens.
4. For FLS use `assets/fls-buttons.css` with Raleway 700. Choose a variant and copy its markup from the [button examples](https://artlesshand.github.io/design-system/guide.html#fls-buttons).
5. Use [the art direction notes](assets/art-direction.md) to choose a reference. Each illustration has a light and a dark file. Choose the appropriate edition for the page. The FLS comic is available for comparison on the [public site](https://artlesshand.github.io/design-system/guide.html#fls).

For documents read [the typesetting guide](assets/documents.md) and use the matching editable [working paper](assets/working-paper.docx) or [proposal](assets/proposal.docx). Replace all sample terms with the actual brief.

## Example requests

- Use `$artlesshand-ui` to design a booking form with a date-range error. Keep my existing checkout logic.
- Use `$artlesshand-documents` to typeset this proposal without changing the copy.
- Use `$artlesshand-illustration` to draw a designer turning a large sheet of paper, in light and dark.
- Use `$artlesshand-motion` to add an interruptible accordion transition and verify reduced motion.
- Use `$artlesshand-review` to review the result at 390px and 1440px and list findings by impact.

The [public index](https://artlesshand.github.io/design-system/llms.txt) links to all component previews. This pack contains style resources and guidance. Choose any external services and publishing actions separately.

# Use Artless System in another project

1. Place `DESIGN.md` at the project root or attach it with a brief. If the project already has a design guide, keep both and tell the agent which applies.
2. For Codex, copy the desired folders from `skills/` into the project’s `.agents/skills/` directory. Keep each folder intact. Start a fresh session if the new skills do not appear. In other tools, attach the relevant SKILL.md and its references.
3. Include `assets/tokens.css` and `assets/fonts.css` for web work. Load `assets/fields.css` for forms and `assets/choices.css` for checkboxes and radios. Keep the font files and licences in `assets/fonts/`. Set `data-theme="dark"` on the root for dark mode. The JSON file mirrors the guide’s design tokens.
4. For FLS use `assets/fls-buttons.css` with Raleway 700. Choose a variant from the [button examples](https://artlesshand.github.io/design-system/guide.html#fls-buttons). For an [illustrated closing section](DESIGN.md#fls-illustrated-closing-section) add `assets/fls-closing.css`. Use `skills/artlesshand-illustration/references/illustrations/F2-archive-boxes.webp` with `fls-closing__art fls-closing__art--archive` to check the scale of the artwork against the [layout example](https://artlesshand.github.io/design-system/guide.html#fls-closing).
5. Choose a drawing from the [illustration catalogue](skills/artlesshand-illustration/references/illustrations.md). The 181 lossless WebPs live in `skills/artlesshand-illustration/references/illustrations/`. Keep the white paper in both themes. The `illustrationCatalogue` in `manifest.json` lists filenames, IDs, descriptions, ink bounds and checksums. For a new drawing start with the [drawing principles](DESIGN.md#illustration) and [art direction notes](assets/art-direction.md).

For documents read [the typesetting guide](assets/documents.md) and use the matching editable [working paper](assets/working-paper.docx) or [proposal](assets/proposal.docx). Replace all sample terms with the actual brief.

## Example requests

- Use `$artlesshand-ui` to design a booking form with a date-range error. Keep my existing checkout logic.
- Use `$artlesshand-documents` to typeset this proposal without changing the copy.
- Use `$artlesshand-illustration` to illustrate the moment a tailor fits a sleeve. Show how the fabric pulls at the elbow. Keep the complete gesture on white paper.
- Use `$artlesshand-motion` to add an interruptible accordion transition and verify reduced motion.
- Use `$artlesshand-review` to review the result at 390px and 1440px and list findings by impact.

The [public index](https://artlesshand.github.io/design-system/llms.txt) links to all component previews. This pack contains style resources and guidance. Choose any external services and publishing actions separately.

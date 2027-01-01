<img src="docs/assets/farzan-balkani.svg" width="130" alt="Farzan Balkani">

# Artless System

[Open the showcase](https://artlesshand.github.io/design-system/) · [Browse components](https://artlesshand.github.io/design-system/components.html) · [Explore illustrations](https://artlesshand.github.io/design-system/guide.html#illustrations)

A personal design system by [Farzan Balkani](https://artlesshand.com) for editorial pages, digital products and documents.

<img src="docs/assets/illustrations/96-magical.webp" width="600" alt="Three origami cranes fly up from a reader’s book.">

## Use with an AI assistant

[Open the prompt builder](https://artlesshand.github.io/design-system/guide.html#ai) · [Download the full kit](https://artlesshand.github.io/design-system/ai/artlesshand.zip) · [Read DESIGN.md](DESIGN.md)

For a single brief, attach `DESIGN.md` and your source material. For a project, copy the relevant skill folders from the downloaded `skills/` directory into `.agents/skills/`. This repository already includes all five. The [Agent Skills format](https://agentskills.io/specification) keeps instructions and their references together.

| Skill | Example brief |
| --- | --- |
| [`$artlesshand-ui`](.agents/skills/artlesshand-ui/SKILL.md) | Build an enquiry form and show error recovery on a phone. |
| [`$artlesshand-documents`](.agents/skills/artlesshand-documents/SKILL.md) | Typeset the attached proposal and preserve its source links. |
| [`$artlesshand-illustration`](.agents/skills/artlesshand-illustration/SKILL.md) | Compose an original scene from a brief and check the silhouette at thumbnail size. |
| [`$artlesshand-motion`](.agents/skills/artlesshand-motion/SKILL.md) | Add a disclosure that reverses cleanly when tapped twice. |
| [`$artlesshand-review`](.agents/skills/artlesshand-review/SKILL.md) | Check both themes at 390px and 1440px and rank issues by impact. |

For automation, start with [llms.txt](docs/llms.txt) or the [JSON index](docs/ai/manifest.json). The [JSON tokens](docs/ai/tokens.json) mirror the [DESIGN.md front matter](https://github.com/google-labs-code/design.md). [AGENTS.md](AGENTS.md) explains how to maintain the repository.

Rebuild after changing tokens, guide text, previews or skills with `python3 scripts/build_ai.py`. Run `python3 scripts/test_ai.py` to check freshness, contrast, links and archives. Both commands use Python 3.9+ and its standard library. The independent format check is `npx @google/design.md lint DESIGN.md`.

## Explore

- **[Design DNA](https://artlesshand.github.io/design-system/guide.html#dna)** — See how scale, whitespace and ink establish a reading order across print and screens.
- **[Motion](https://artlesshand.github.io/design-system/guide.html#motion)** — Use the timer in the [component toolbar](https://artlesshand.github.io/design-system/components.html?view=navigation) to see real interactions at quarter speed. Compare the same movements at normal speed or with instant changes in the guide. A system preference for reduced motion takes priority.
- **[FLS](https://artlesshand.github.io/design-system/guide.html#fls)** — Compare a single headline in both styles and step through three frames from the [studio homepage](https://fls.ae/). Raleway, #0432FF, #FF4B23 and the 480ms entrance and 420ms crossfade belong to this variation. Try the [six button treatments](https://artlesshand.github.io/design-system/guide.html#fls-buttons) or download the [studio CSS](docs/assets/fls-buttons.css).

- **[Icons](https://artlesshand.github.io/design-system/guide.html#icons)** — Copy the SVG for a control. The [local set](docs/assets/icons.js) adapts [Lucide Animated](https://github.com/pqoqubbw/icons) to [CSS transitions](docs/assets/icons.css). [Licence notices](docs/assets/icons-LICENSE.txt).
- **Foundations** — Download the [signature](docs/assets/farzan-balkani.svg), copy colour values, check link contrast, and typeset a sample.
- **Components** — The [component library](https://artlesshand.github.io/design-system/components.html) has its own page. Switch examples with Back and Forward. Drafts and filters last until reload. Phones use the available width. Wider screens offer size presets that fit. Expand an example in place and press Escape to return. Try the [form controls](https://artlesshand.github.io/design-system/components.html?view=fields), [project tracker](https://artlesshand.github.io/design-system/components.html?view=data) and [mobile navigation](https://artlesshand.github.io/design-system/components.html?view=mobile).
- **Templates** — Compare the [homepage](https://artlesshand.github.io/design-system/library.html?view=home), [case study](https://artlesshand.github.io/design-system/library.html?view=case) and [documents](https://artlesshand.github.io/design-system/guide.html#documents). Open the editable [working paper](docs/assets/working-paper.docx) or [proposal](docs/assets/proposal.docx) in Word or Google Docs. See the [typesetting guide](docs/assets/documents.md). Both examples use fictional content.
- **Illustrations** — Browse [201 drawings](https://artlesshand.github.io/design-system/guide.html#illustrations) by number, title, action or series. Use the [local catalogue](.agents/skills/artlesshand-illustration/references/illustrations.md) and [art direction notes](docs/assets/art-direction.md) offline.

Forms and data controls run locally as demonstrations. The theme follows the system preference until you choose one. The browser remembers that choice.

## Design decisions

Roboto Serif carries headlines and editorial emphasis. Open Sans handles interface copy and controls. Both document examples use Roboto Serif throughout. Spacing starts at 4px. Press feedback is immediate. Colour settles in 100ms, selection in 180ms and an entrance in 220ms, with reduced motion support.

Keep signature blue for graphic shapes and primary actions. Use the link token for text so links stay legible on dark paper. Orange marks a small detail. In the illustrations, give each scene one clear gesture, preserve natural hands and use a few angular changes in fabric to suggest movement. The 201 AI-generated illustrations keep their white paper in both gallery themes. On the homepage a mask lets the grey background show through the ring in study 02.

## Use the tokens

Copy [tokens.css](docs/assets/tokens.css) into your project. For the typefaces, keep [fonts.css](docs/assets/fonts.css) alongside its [fonts directory](docs/assets/fonts). The font licences are included there.

```css
@import url("assets/fonts.css");
@import url("assets/tokens.css");

body {
  background: var(--color-paper);
  color: var(--color-ink);
  font-family: var(--font-body);
}

h1 {
  font-family: var(--font-display);
  margin-block-end: var(--space-6);
}

a {
  color: var(--color-link);
}
```

Set `data-theme="dark"` on the root HTML element for the dark palette. See [theme.js](docs/theme.js) for the preference and artwork switching logic.

## Run locally

From the repository root, run `python3 scripts/serve_tests.py` and visit [localhost](http://127.0.0.1:8769/). Stop the preview before running the browser suite so it can start its own server on the same port.

The showcase uses plain HTML, CSS and JavaScript. The illustrated introduction lives in `docs/index.html` and `cover.css`. The reference sections live in `guide.html` and `guide.js`. The searchable catalogue lives in `components.html` and `components.js`. Each uses `site.css` and `site.js` for shared styles and navigation. The examples live in `docs/library.html`, `library.css` and `library.js`.

The interactive studies live in `docs/plates.js`, `docs/studies.js` and `docs/studies.css`. The 18 series include the three FLS studies. Maintain the ordered catalogue in `illustrations.json` and the lossless files in `docs/assets/illustrations/`. Rebuild the kit to refresh the gallery data, skill references and downloads.

## Check a change

[![Artless System checks](https://github.com/artlesshand/design-system/actions/workflows/quality.yml/badge.svg?branch=main)](https://github.com/artlesshand/design-system/actions/workflows/quality.yml)

Run `npm run check` before pushing. The [quality guide](QUALITY.md) covers setup, the 24 usability checks and how to inspect a failed run. GitHub Actions publishes the tested site from `main` after the checks pass.

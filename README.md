# Artlesshand Design System

[Open the showcase](https://artlesshand.github.io/design-system/) · [Browse components](https://artlesshand.github.io/design-system/#library) · [Explore illustrations](https://artlesshand.github.io/design-system/#illustrations)

A personal design system by [Farzan Balkani](https://artlesshand.com) for editorial pages, digital products and documents.

<img src="docs/assets/letterform.webp" width="600" alt="A designer drawing a blue lowercase a at an easel">

## Explore

- **[Design DNA](https://artlesshand.github.io/design-system/#dna)** — See how scale, whitespace and ink establish a reading order across print and screens.
- **[Motion](https://artlesshand.github.io/design-system/#motion)** — Try six examples at normal speed, quarter speed or with instant changes. A system preference for reduced motion takes priority.
- **[FLS](https://artlesshand.github.io/design-system/#fls)** — Compare a single headline in both styles and step through three frames from the [studio homepage](https://fls.ae/). Raleway, #0432FF, #FF4B23 and the 480ms entrance and 420ms crossfade belong to this variation.

- **Foundations** — Copy colour values, check link contrast, typeset a sample and replay the motion timings.
- **Components** — Search 14 views, change the preview width or open an example on its own. Try the [form controls](https://artlesshand.github.io/design-system/?view=fields#library), [project tracker](https://artlesshand.github.io/design-system/?view=data#library) and [mobile navigation](https://artlesshand.github.io/design-system/?view=mobile#library).
- **Templates** — Compare the [homepage](https://artlesshand.github.io/design-system/library.html?view=home), [case study](https://artlesshand.github.io/design-system/library.html?view=case) and [document](https://artlesshand.github.io/design-system/library.html?view=document).
- **Illustrations** — Inspect the silhouette, grip, folds, face, shoes and accent in *Letterform*. Open a scene and download its light or dark edition. Change the theme in the header to switch editions.

Forms and data controls run locally as demonstrations. The theme follows the system preference until you choose one. The browser remembers that choice.

## Design decisions

Roboto Serif carries headlines and editorial emphasis. Open Sans handles reading, labels and controls. Spacing starts at 4px. Motion uses 120ms for a press, 200ms for a selection and 280ms for an entrance, with reduced motion support.

Keep signature blue for graphic shapes and primary actions. Use the link token for text so links stay legible on dark paper. Orange marks a small detail. In the illustrations, give each scene one clear gesture, preserve natural hands and use a few angular changes in fabric to suggest movement. The three AI-generated scenes have separate dark editions to preserve the figures against a dark ground.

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

From the repository root, run `python3 -m http.server 8767 --bind 127.0.0.1 --directory docs` and visit [localhost](http://127.0.0.1:8767/).

The showcase uses plain HTML, CSS and JavaScript. Edit `docs/index.html`, `site.css` and `site.js` for the landing page. The examples live in `docs/library.html`, `library.css` and `library.js`. GitHub Pages serves the `docs` directory on `main` directly.


The interactive studies live in `docs/studies.js` and `docs/studies.css`. The FLS comparison uses the studio’s headline and the first three panels of its homepage comic. Those assets are separate from the downloadable Artlesshand scenes.

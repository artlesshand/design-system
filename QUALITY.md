# Checking Artless System

Run the same checks locally and in [GitHub Actions](.github/workflows/quality.yml). Each push and pull request runs the suite. Only a successful run on `main` can send its tested copy of `docs/` to Pages. A failed check leaves the published version in place. This protects publication. Contributors can still push work in progress.

## Run locally

Use Node 22.18 or later in the 22 series and Python 3.12. From the repository root, run the following commands.

```sh
npm ci --ignore-scripts
npx playwright install chromium webkit
npm run check
```

On a fresh Linux runner use `npx playwright install --with-deps chromium webkit`. The test server binds to 127.0.0.1 on port 8769 and serves only `docs/`. Leave that port free. The suite starts and stops the server itself.

| Command | Purpose |
| --- | --- |
| `npm run format` | Format web and test sources, then rebuild the public downloads and versioned asset URLs. Review the diff. |
| `npm run build` | Rebuild derived files without formatting sources. |
| `npm run lint` | Check JavaScript and formatting without rewriting files. |
| `npm run test:static` | Verify generated files, archives, tokens, links, labels, editable documents and motion logic. |
| `npm run test:browser` | Exercise the interface in eight browser, size and theme combinations. |
| `npm run check` | Run all three checks above without updating the site. |

Use `npm run test:browser -- --project=webkit-phone-dark -g 'wrists'` to isolate one test. Run `npx playwright show-report` to inspect the latest local run. Each browser failure captures a trace and screenshot. GitHub retains the browser report for seven days. Keep local reports out of commits.

## What the browser checks

[Playwright](playwright.config.cjs) runs Chromium and WebKit with a 1440 × 960 desktop and a 390 × 820 touch viewport, each in light and dark mode. Layout checks add 320 and 768 pixels. The landing crop also runs at 741 pixels, just above the layout change. [Consistency checks](tests/consistency.spec.cjs) attach screenshots so reviewers can see where the wrists meet the edge of the section.

The illustration checks switch series by keyboard in every topic, decode each study, check the guides and thumbnail state, and match both editions against the AI manifest. Each original must have a distinct counterpart in the same topic and position. The two “compare both editions” tests in the Chromium desktop light report attach paired images for every study, white paper on the left and black on the right. The attachments labelled “Details” show faces, hands and supports at native resolution. Update the crop coordinates in `artDetails` if the composition moves. The suite checks that each crop fits on the canvas. Check the gesture, points of support and alignment by eye. The tests verify alt text, file selection and the 1536 × 1024 canvas. See the [illustration review](ILLUSTRATION-REVIEW.md) for the checks specific to each drawing.

The suite checks the landing page, ten guide chapters and the standalone previews with axe. [Browser fixtures](tests/fixtures.cjs) surface uncaught exceptions, console errors and HTTP failures. The interaction tests cover the embedded catalogue as well. Mobile runs use browser emulation. Review changed artwork, actual device input, screen reader output and printed page breaks separately when relevant. Automated checks cannot judge those reliably.

## Motion checks

At normal speed the [motion suite](tests/motion.spec.cjs) samples a real filter change at 0, 60, 100, 150 and 180ms. The results must change immediately and the movement must continue through 100ms without overshooting. The suite also checks the hit area during a press, direction of travel, CSS and script timings, quarter speed and changes to reduced motion. [Catalogue tests](tests/system.spec.cjs) also inspect computed transition durations in every preview. Native range thumbs follow the pointer directly. Disabled, read-only and inline text controls have separate rules.

When adding a component, choose the corresponding [interaction in DESIGN.md](DESIGN.md) and use the shared motion tokens. Test the activation, interruption and final state. Inspect both directions using the timer in the preview toolbar. The timer leaves navigation outside the frame at normal speed.

## Usability regressions

The numbers match the original audit. Search the test titles in [interactions](tests/interactions.spec.cjs) and [system](tests/system.spec.cjs) to reproduce a finding.

| ID | Behaviour to preserve |
| --- | --- |
| 01 | Sorting keeps each selection with its project. Filtering drops hidden selections before a bulk action. |
| 02 | Opening a saved enquiry preserves newer edits until the user chooses to restore it. |
| 03 | A focused control remains visible below the preview toolbar. |
| 04 | Enter in search navigates to a preview without validating another form. |
| 05 | Disabled FLS links and submit controls stay disabled in the example and the copied markup. |
| 06 | Button text remains readable throughout the colour change. |
| 07 | The size slider announces its name and value. |
| 08 | Changing a service leaves an unresolved email error visible. |
| 09 | Leaving a preview conceals any revealed password. |
| 10 | Removing an attachment preserves the other fields. |
| 11 | The error summary links to each invalid field and updates as errors are corrected. |
| 12 | Labels stay stable while hints, counters and errors change. |
| 13 | At a pagination boundary, focus moves to the current page. |
| 14 | Empty, focused and disabled controls stay distinct. Unchecked checkboxes and radio buttons have different shapes. |
| 15 | Phone users can choose a sort field and direction. The selection column stays aligned. |
| 16 | Standalone actions maintain a 44 × 44 pixel target. |
| 17 | Feedback reflects the current saved list after removal. |
| 18 | While a dialog is open, the surrounding preview controls are inert. Escape closes the top layer first. |
| 19 | The component browser handles frame loading and reloads without errors. |
| 20 | Reverse tabbing from the mobile menu reaches its trigger. |
| 21 | The type sample grows with the text and preserves edits during resizing. |
| 22 | Playback continues from the manually selected panel. |
| 23 | Preview links have usable destinations and preserve browser navigation. |
| 24 | The review checklist reaches every other preview. |

## Make a change

- Change shared values in [tokens.css](docs/assets/tokens.css), design guidance in the body of [DESIGN.md](DESIGN.md) and skill instructions in `.agents/skills/*/SKILL.md`. [The exporter](scripts/build_ai.py) owns the generated front matter, references, manifests, downloads and asset versions.
- Add a preview to [catalogue.js](docs/catalogue.js) and the selector in [library.html](docs/library.html). Give the section matching `id="ah-example"` and `data-preview="example"` values. Add a real link with `href="library.html?view=example"` and `data-go="example"` to the review checklist.
- Keep routing in [library.js](docs/library.js) and the frame controls in [components.js](docs/components.js). Group behaviour by feature as in [forms](docs/forms.js), [projects](docs/projects.js), [mobile](docs/mobile.js) and [proofs](docs/proofs.js). Use the shared field and choice styles.
- Reproduce a new defect in a test first. Assert the visible outcome, including keyboard focus or recovery when relevant. Run the focused case, then the full suite. Check affected layouts in both themes and commit the regenerated files alongside the source.

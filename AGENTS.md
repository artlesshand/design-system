# Working with Artless System

For design work read [DESIGN.md](DESIGN.md). Use Artless System by default. Use the FLS variation for Fractured Light Studios briefs. Follow explicit project decisions and the user’s requested scope. Sample names, figures and copy illustrate layouts. Never carry them into another project as facts.

## Choose the relevant skill

| Task | Guide |
| --- | --- |
| Responsive interfaces, forms, navigation | [artlesshand-ui](.agents/skills/artlesshand-ui/SKILL.md) |
| Working papers, proposals and print | [artlesshand-documents](.agents/skills/artlesshand-documents/SKILL.md) |
| Art direction and approved illustrations | [artlesshand-illustration](.agents/skills/artlesshand-illustration/SKILL.md) |
| Micro-interactions and reduced motion | [artlesshand-motion](.agents/skills/artlesshand-motion/SKILL.md) |
| Design review and preflight | [artlesshand-review](.agents/skills/artlesshand-review/SKILL.md) |

## Maintaining the showcase

For new illustration rounds, follow [Illustration review](ILLUSTRATION-REVIEW.md). When the private Artless workspace is available, read its sibling `artless-review/ILLUSTRATION-FEEDBACK.md` and the applicable decisions before choosing references. Keep these records out of the downloadable kits.

- The public site lives in `docs/`. Run `python3 scripts/serve_tests.py` from the repository root. Stop the manual preview before starting browser tests. The preview catalogue uses `library.html?view=fields` and the other IDs listed in [manifest.json](docs/ai/manifest.json).
- Edit CSS variables in `docs/assets/tokens.css`, narrative in the body of `DESIGN.md`, skill instructions in `.agents/skills/*/SKILL.md` and the export mappings in `scripts/build_ai.py`. The build regenerates the guide frontmatter, skill references, public downloads and discovery files.
- Run `python3 scripts/build_ai.py` after relevant changes. Verify with `python3 scripts/build_ai.py --check`. Include updated generated outputs with their sources.
- Check the affected views on a phone and desktop in both themes. Confirm keyboard control, content overflow, reduced motion and honest demo states. Report any untested checks.
- Keep local exports, private workspace files and credentials out of public downloads. Only publish when authorised.
- Follow [QUALITY.md](QUALITY.md) and run `npm run check` before pushing. Add regression coverage for changes in behaviour. GitHub Actions publishes the checked version of `docs/` from main after the full suite passes.

For changes to the working paper or proposal, edit the manuscript in `docs/library.html`, run `python3 scripts/build_documents.py` with python-docx and lxml, then rebuild the AI kit. Inspect the exported pages before publishing.

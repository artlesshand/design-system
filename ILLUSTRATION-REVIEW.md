# Illustration review

The [catalogue](.agents/skills/artlesshand-illustration/references/illustrations.md) lists all 201 approved studies. Keep the review IDs intact. The numbering skips 77. Keep 86 and 86B as separate works. The two approved versions of 121 use IDs 121A and 121B. Include F1–F3 in the same collection.

## Before a new review

1. Find the last decision for each ID and version. Carry its notes forward as checks. Preserve approved alternatives under distinct IDs. Record a new drawing as pending until reviewed.
2. State the action, its consequence and what bears the weight. Choose two approved references for different decisions. Use rejected versions only to identify the defect. For a redraw change the pose, support or viewpoint. For a targeted edit keep everything else in place.
3. Inspect every picture at 144px with captions hidden and again at full size. Check both arms and hands, both complete leg paths, the ground and the prop. Follow [the art direction notes](docs/assets/art-direction.md#decide-what-to-redraw) for specific corrections. A hand close-up should include the wrist and the surface it touches.
4. Show the current drawings together. Preserve prior notes separately. Leave unreviewed items undecided. Approval alone keeps a drawing in review storage until a library update is requested.

## Check a replacement

1. Match the approved source, ID and action. Export one lossless WebP at 1536 × 1024 and compare the decoded pixels to the approved source.
2. Replace the file in `docs/assets/illustrations/`. Update its filename, description, SHA-256 and ink bounds in [illustrations.json](illustrations.json). Bounds give left, top, width and height in source pixels. Remove the superseded file and its generated skill copy if the filename changes.
3. Run `npm run build` and `npm run check`. The gallery, machine-readable manifest and both downloadable kits should agree.
4. Inspect the [gallery](docs/guide.html#illustrations) on a phone and a desktop in both themes. Check the full frame, ink bounds and thumbnail silhouette. Review any page using that study, including the homepage mask if 02 changes and the FLS mask if F2 changes.

Keep review decisions, working drawings and superseded exports outside the design system.

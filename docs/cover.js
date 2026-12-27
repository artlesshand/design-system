// Keep type at full contrast throughout the rise, especially on blue paper.
artlessMotion.once(
  all(
    ".on-paper .essay, .paper-proof, .drawing-story .essay, .studio-story .essay, .comic, .colophon",
  ),
  { fade: false },
);
artlessMotion.once(all(".drawing-story .feature"));

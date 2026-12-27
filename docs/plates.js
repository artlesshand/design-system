(() => {
  // Locations use the native 1536 × 1024 artboard, independent of display size.
  const drawings = {
    carry: [
      "Paper delivery",
      "A woman walks with a roll of paper in the crook of her arm.",
      "The forearm takes the weight of the roll. The thumb rests on top while the fingers curl underneath.",
    ],
    easel: [
      "The first coat",
      "A designer steadies a board on an easel and paints a blue rectangle.",
      "The lower hand wraps around the edge of the board. The upper hand holds the brush close to the bristles.",
    ],
    ink: [
      "Blue ink",
      "A hand grips an orange handle as a roller lays down blue ink.",
      "Follow the thumb up the orange handle. The black frame divides the pressure between the two ends of the cylinder.",
    ],
    crease: [
      "The fold",
      "Two hands press down the flap of a blue envelope.",
      "The fingers of the left hand spread across the sheet. Two fingertips on the right meet at the edge of the flap.",
    ],
    thread: [
      "The last stitch",
      "A bookbinder draws orange thread through the spine of a blue book.",
      "The stitches follow the spine until the thread turns towards the fingertips. A slack curve here would change the action.",
    ],
    inspect: [
      "Checking the proof",
      "A printer steadies a black loupe over a blue halftone print.",
      "A narrow gap separates the nose from the glass. The fingertip touches the base of the loupe just above the dots.",
    ],
    glass: [
      "Through the loupe",
      "A printer’s loupe magnifies blue dots on a proof.",
      "The blue dots grow in the lens. A white reflection crosses the glass and a second one breaks where the barrel flares.",
    ],
    hang: [
      "Hanging the print",
      "One designer tapes a blue poster in place while another checks its top edge.",
      "The left hand holds the corner level. The other reaches for the tape. Across the sheet, the second designer checks their alignment.",
    ],
    reading: [
      "Reading copy",
      "A woman sits on a bench with a blue booklet open in her hands.",
      "Her elbow rests on the nearer knee. The two shoes sit flat, one a little ahead of the other.",
    ],
    shoot: [
      "The photographer",
      "A photographer kneels, holding a camera to his eye.",
      "The strap hangs straight down beside the photographer’s bent knee. It shows how far he’s leaning forward.",
    ],
    frames: [
      "Contact strip",
      "Two hands hold a strip of three blue and white exposures.",
      "The strip bows between the thumbs. The repeating holes hold the frames together as the staircase shifts from one exposure to the next.",
    ],
    camera: [
      "Still life",
      "A rangefinder camera, a blue strap and one roll of film.",
      "Follow the strap from the left lug to the right. The strap disappears behind the canister, placing the film closer to us.",
    ],
    letterform: [
      "Letterform",
      "A seated designer draws a lowercase a.",
      "The pencil meets the edge of the blue stroke. The white triangle between the forearms keeps both gestures legible.",
    ],
    proofs: [
      "Proofing",
      "A designer aligns letter proofs on a table.",
      "One palm keeps the paper flat. The other hand lifts a corner. The lifted corner tells us which sheet is moving.",
    ],
    critique: [
      "Critique",
      "Two designers discuss a poster.",
      "One figure extends her hand. The other folds his arms. Leave enough space beside the poster for both gestures to read.",
    ],
  };
  const studio = {
    Weight: [
      "Foot, knee and seat",
      "Start at the floor. Check which foot is carrying weight before drawing the trouser folds.",
      [
        "shoot",
        "Three points on the floor",
        "The front foot lies flat. The back knee takes the weight and the rear toe turns under. The elbow sits on the high knee, so the camera feels steady.",
        "M306 1002 H545 M708 1004 H1059 M1148 1002 H1237 M586 462 Q646 515 714 479",
      ],
      [
        "letterform",
        "Sitting with crossed legs",
        "The seat takes most of her weight. One shoe reaches the floor while the other hangs back. The open space beneath the crossed leg keeps the two feet separate.",
        "M1106 673 H1373 M301 1008 H575 M818 956 H1003",
      ],
      "Cover the stool or the photographer’s front foot. If the figure starts to float, that support belongs in the composition.",
    ],
    Hands: [
      "The grip",
      "Place the thumb and index finger against the paper. Group the fingers that curl behind it.",
      [
        "frames",
        "Pinch the edge",
        "The thumbs cover the film and the index fingers disappear behind it. A sliver of black between the folded fingers gives them depth. An uninterrupted outline around every joint would compete with the photographs.",
        "M249 390 a76 76 0 1 0 152 0 a76 76 0 1 0 -152 0 M1115 390 a76 76 0 1 0 152 0 a76 76 0 1 0 -152 0",
      ],
      [
        "proofs",
        "Pin one sheet, move another",
        "The near palm spreads flat on the black letter. On the far sheet, only the tips meet the edge. Straightening both wrists would turn a small adjustment into a push.",
        "M587 541 a90 60 0 1 0 180 0 a90 60 0 1 0 -180 0 M951 431 a64 64 0 1 0 128 0 a64 64 0 1 0 -128 0",
      ],
      "At thumbnail size, check which side of the object the thumb is on. If it looks glued to the surface, restore the overlap before drawing a nail.",
    ],
    Gaze: [
      "The line of sight",
      "Draw a line from the brow to the object. If it misses, adjust the head before adding detail to the eye.",
      [
        "critique",
        "Looking at the poster",
        "She looks across the top of the sheet. He looks down at the blue shape. Her open hand brings us back to the same spot. The empty band above the poster leaves room for that exchange.",
        "M553 141 L855 119 M869 142 L737 256 M640 301 L719 270",
      ],
      [
        "letterform",
        "Following the pencil",
        "The lowered brow and the angle of the pencil meet on the letter. One dark mass of hair frames the white cheek. The face needs very few marks once that angle is right.",
        "M868 153 L584 351 L787 268",
      ],
      "Cover the eyes. The tilt of the head and the direction of the hand should still tell you what matters.",
    ],
    "Cloth & shoes": [
      "The knee and the crease",
      "The contour follows the curve of the knee. Inside it, a long triangle marks the fold.",
      [
        "letterform",
        "Hanging fabric",
        "A long white wedge opens below the knee. It stops at the hem, leaving the ankle clean. The black heel and toe are joined by one rising arch. A buckle or a second sole would pull attention away from the hand.",
        "M854 522 L797 778 M309 946 Q417 946 486 871 M323 987 Q422 992 519 939",
      ],
      [
        "shoot",
        "Compressed fabric",
        "The front knee is round on the outside. The white slits fan sharply down the thigh. At the back foot, a small triangle of exposed ankle separates the black shoe from the blue cuff.",
        "M547 474 Q598 430 682 482 M594 508 L769 679 M1034 849 L1091 957 L1187 944",
      ],
      "Trace the outside edge with one finger. Let it bend around the knee. Keep the hard zigzags for the creases.",
    ],
    Colour: [
      "The clip and the film label",
      "In both drawings the only orange belongs to a small object you could pick up.",
      [
        "proofs",
        "The paper clip",
        "The blue moves from the bent shoulder, down the sleeve and into the type proofs. The little orange clip sits just beyond the last sheet. It gives the eye a place to stop.",
        "M589 155 L877 325 L967 484 L963 596 M1106 490 a62 55 0 1 0 124 0 a62 55 0 1 0 -124 0",
      ],
      [
        "camera",
        "The film canister",
        "The lens and strap share one blue. The orange film label breaks the loop at the front of the drawing and separates the canister from the camera body.",
        "M234 403 C-117 1121 360 883 747 839 Q889 809 1059 828 M1144 711 a94 78 0 1 0 188 0 a94 78 0 1 0 -188 0",
      ],
      "Cover the orange detail. You should still be able to see which sheet is moving and where the strap passes behind the film.",
    ],
    Scale: [
      "One camera at two sizes",
      "At arm’s length the strap identifies the camera. Up close, the lens takes up much of the picture.",
      [
        "shoot",
        "When it’s a prop",
        "A short cylinder, a light top plate and the hanging strap identify the camera. The little gap beneath the wrist is more valuable than any dial. Keep it open.",
        "M434 111 H611 V256 H434 Z M487 318 Q438 548 553 474",
      ],
      [
        "camera",
        "When it’s the subject",
        "Now there’s room for the broken white rings around the lens and a single crescent of reflected light. A small patch of halftone suggests the grip. Leave the rest of the casing solid.",
        "M888 392 Q1033 429 982 559 M313 250 L548 229 L318 415 Z",
      ],
      "Switch to thumbnails. The lens should still read as glass even when the individual dots on the grip disappear.",
    ],
    "Dark paper": [
      "White cuts on black",
      "Compare the photographer’s hair, cuff and heel. A few white marks keep them visible against black.",
      [
        "shoot",
        "On white",
        "White space inside the strap describes the loop. The upper back can stay solid black all the way to the edge. The small orange tab is enough to interrupt the strap.",
        "M502 292 Q438 521 565 472 M828 151 Q946 185 1090 455",
        "light",
      ],
      [
        "shoot",
        "On black",
        "Short white cuts pick out the curls, cuff and heel. Two small highlights trace the strap. Parts of the back can disappear into the ground because the collar and waist already tell us where the body turns.",
        "M538 112 Q632 -29 775 42 M483 331 L478 453 M1101 835 Q1192 794 1248 982",
        "dark",
      ],
      "Compare the face, lens and blue trousers across both editions. A global colour inversion would change all three. Redraw only the edges that disappear.",
    ],
  };
  // Each topic pairs two studies. Only the paper comparison forces an edition.
  const printShop = {
    Weight: [
      "Mid-stride and at rest",
      "Start at the heels. One figure has just taken a step. The other can keep working without moving either foot.",
      [
        "carry",
        "Pushing off",
        "The back toe still touches the ground as the front foot lands. Her free arm swings back to balance the roll.",
        "M482 915 Q543 1004 587 1004 H665 M775 1006 H986",
      ],
      [
        "easel",
        "Standing at the easel",
        "His hips stay between his feet. A small bend at the elbow lets him reach the paper without leaning over the stand.",
        "M724 994 H852 M868 1011 H1005 M881 412 V980",
      ],
      "Hide the top half of each drawing. Which foot could you lift without changing the pose?",
    ],
    Hands: [
      "Pressing and pulling",
      "In both drawings the left hand holds the paper still. The right hand tells you what happens next.",
      [
        "crease",
        "Pressure at the fold",
        "The left hand spreads the sheet flat. On the right, the index and middle fingers press together just across the edge of the flap.",
        "M325 342 Q484 221 658 351 M778 350 Q836 229 940 340",
      ],
      [
        "thread",
        "Tension at the stitch",
        "The right thumb meets the tip of the index finger. The remaining fingers hang below the thread, with a gap between each tip.",
        "M1040 250 Q963 340 1045 405 M665 297 Q606 367 731 385",
      ],
      "Look at the space between thumb and forefinger. It stays open as the hand presses and closes as the hand pulls.",
    ],
    Gaze: [
      "From a distance and up close",
      "The tilt of a head can point to a whole edge or a spot as small as a dot.",
      [
        "hang",
        "Checking the top edge",
        "Her chin lifts towards the tape. His gaze comes in from the opposite side. Keep the top edge clear between them.",
        "M351 196 L760 64 L1200 133",
      ],
      [
        "inspect",
        "Checking the ink",
        "The brow slopes down towards the loupe. Leave a sliver of space between nose and rim so the two profiles stay separate.",
        "M949 470 L1063 607 V832",
      ],
      "Trace the gaze before adding a pupil. At thumbnail size the angle of the face has to do most of the work.",
    ],
    Colour: [
      "Where the orange goes",
      "A small patch of orange can locate a grip. A thinner stroke can carry the eye across a wider space.",
      [
        "ink",
        "Inside the grip",
        "A narrow strip of orange shows between the thumb and the knuckles. Keep the wrist in line with the middle of the roller.",
        "M697 446 V636 M831 449 V573 M655 422 H886",
      ],
      [
        "thread",
        "Along the spine",
        "The orange stitches break the blue edge at regular intervals. The final stitch leaves the book and crosses the gap to the hand.",
        "M402 218 L708 296 H1004",
      ],
      "Switch to thumbnails. The orange grip on the roller should still be visible. On the book, look for the thread stretched across the gap before you count the stitches.",
    ],
    Scale: [
      "What the printer sees",
      "Follow the dots from the proof into the glass. The second view needs a different angle to show the effect of the lens.",
      [
        "inspect",
        "At the desk",
        "One fingertip steadies the loupe. A slim blue oval inside the rim tells us the lens is clear.",
        "M947 582 Q1061 512 1187 583 M873 845 Q934 871 984 835",
      ],
      [
        "glass",
        "Through the lens",
        "From above, the rim opens out. The small dots below the foot of the loupe become broad discs inside it.",
        "M359 847 L645 281 M286 847 a73 52 0 1 0 146 0 a73 52 0 1 0 -146 0 M586 281 a59 50 0 1 0 118 0 a59 50 0 1 0 -118 0",
      ],
      "Compare the orange corner and the blue dots. The corner tells you it’s the same proof. The change in dot size tells you what the glass does.",
    ],
    "Dark paper": [
      "Letting the easel disappear",
      "The paper and the trousers hold their colour. Watch what happens to the support under the board.",
      [
        "easel",
        "On white",
        "Three black legs hold up the ledge. The gap between the two on the left makes the angle of the easel easy to see.",
        "M375 986 L516 363 M565 541 L623 986 M680 530 L770 935",
        "light",
      ],
      [
        "easel",
        "On black",
        "A few white cuts pick out the stand. The hand and the white margin of the board still meet just above the ledge.",
        "M394 944 L469 574 M445 798 H601 M683 521 L749 903",
        "dark",
      ],
      "Look below the board. How much of the stand can disappear before the paper starts to float?",
    ],
    "Cloth & shoes": [
      "From hip to hem",
      "Compare the straight leg with the bent knee. The folds change direction where the fabric pulls tight.",
      [
        "carry",
        "The trailing leg",
        "A long diagonal fold follows the back calf. The cut on the front leg runs almost vertically down to the planted foot.",
        "M565 843 L682 707 M836 717 L838 915 M537 900 L624 943",
      ],
      [
        "reading",
        "The bent knee",
        "Two folds meet at the knee. A dark wedge under the near cuff shows its thickness just above the ankle.",
        "M611 660 L796 521 L864 829 M723 919 Q787 892 900 874",
      ],
      "Compare the gap between the cuffs. It opens high on the walking figure and much lower on the reader.",
    ],
  };
  // Cropped subjects should meet the frame. Keep breathing room around whole figures.
  const fullBleed = new Set([
    "crease",
    "thread",
    "inspect",
    "glass",
    "ink",
    "hang",
  ]);
  const series = { print: printShop, studio };
  const topics = Object.keys(studio);
  let collection = printShop;
  const tabs = get("#art-topics"),
    pair = get("#art-pair"),
    guide = get("#art-guides"),
    small = get("#art-small");
  const dark = () => document.documentElement.dataset.theme === "dark";
  const file = (id, mode) =>
    "assets/" +
    id +
    ((mode ? mode === "dark" : dark()) ? "-dark" : "") +
    ".webp";
  const dialog = get("#lightbox");
  let opened,
    current = 0;
  function showArt(mode) {
    const [, alt] = drawings[opened];
    get("#lightbox img").src = get("#lightbox a").href = file(opened, mode);
    get("#lightbox img").alt = alt;
    setPressed("[data-edition]", get('[data-edition="' + mode + '"]'));
    get("#lightbox img").dataset.paper = mode;
  }
  function enlarge(id, mode) {
    opened = id;
    get("#art-title").textContent = drawings[id][0];
    get("#art-description").textContent = drawings[id][2];
    showArt(mode || (dark() ? "dark" : "light"));
    dialog.showModal();
  }
  all("[data-edition]").forEach(
    (b) =>
      (b.onclick = () => {
        if (b.getAttribute("aria-pressed") === "true") return;
        showArt(b.dataset.edition);
      }),
  );
  get("#close").onclick = () => dialog.close();
  function art(id, mode) {
    const img = new Image(1536, 1024);
    img.loading = "lazy";
    img.src = file(id, mode);
    img.alt = drawings[id][1];
    return img;
  }
  function render(index) {
    current = index;
    const [title, intro, first, second, test] = collection[topics[index]];
    setPressed("[data-topic]", tabs.children[index]);
    get("#art-question").textContent = title;
    get("#art-intro").textContent = intro;
    get("#art-test").textContent = test;
    pair.replaceChildren();
    for (const [id, heading, body, path, mode] of [first, second]) {
      const figure = document.createElement("figure");
      const stage = document.createElement("button");
      stage.className = "art-stage";
      if (fullBleed.has(id)) stage.classList.add("full-bleed");
      stage.dataset.paper = mode || (dark() ? "dark" : "light");
      stage.setAttribute(
        "aria-label",
        "Open " + drawings[id][0] + ", " + heading,
      );
      stage.onclick = () => enlarge(id, mode);
      const sheet = document.createElement("span");
      sheet.append(art(id, mode));
      sheet.insertAdjacentHTML(
        "beforeend",
        '<svg class="construction" viewBox="0 0 1536 1024" aria-hidden="true"><path d="' +
          path +
          '"/><path d="' +
          path +
          '"/></svg>',
      );
      stage.append(sheet);
      const cap = document.createElement("figcaption");
      const h = document.createElement("h4");
      h.textContent = heading;
      const p = document.createElement("p");
      p.textContent = body;
      cap.append(h, p);
      figure.append(stage, cap);
      pair.append(figure);
    }
  }
  for (const button of all("[data-series]")) {
    button.onclick = () => {
      const next = series[button.dataset.series];
      if (collection === next) return;
      collection = next;
      setPressed("[data-series]", button);
      render(current);
      artlessMotion.refresh(pair);
    };
  }
  for (const [index, label] of topics.entries()) {
    const b = document.createElement("button");
    b.dataset.topic = index;
    b.textContent = label;
    b.onclick = () => {
      if (current === index) return;
      render(index);
      artlessMotion.refresh(pair);
    };
    tabs.append(b);
  }
  for (const b of [guide, small]) {
    b.onclick = () => {
      const on = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", String(on));
      pair.classList.toggle(b === guide ? "marked" : "miniature", on);
    };
  }
  for (const [id, [label]] of Object.entries(drawings)) {
    const b = document.createElement("button");
    const figure = document.createElement("figure");
    const caption = document.createElement("figcaption");
    b.append(art(id), label);
    b.setAttribute("aria-label", "Preview " + label);
    for (const mode of ["light", "dark"]) {
      const link = document.createElement("a");
      link.href = file(id, mode);
      link.download = id + "-" + mode + ".webp";
      link.textContent = mode === "light" ? "Light" : "Dark";
      link.setAttribute(
        "aria-label",
        "Download " + label + " for " + mode + " backgrounds",
      );
      caption.append(link);
    }
    figure.append(b, caption);
    b.onclick = () => enlarge(id);
    get(".gallery").append(figure);
  }
  document.addEventListener("themechange", () => render(current));
  render(0);
})();

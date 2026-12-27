(() => {
  // Locations use the native 1536 × 1024 artboard, independent of display size.
  const drawings = {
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
  const lessons = [
    [
      "Weight",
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
    [
      "Hands",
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
    [
      "Gaze",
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
    [
      "Cloth & shoes",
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
    [
      "Colour",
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
    [
      "Scale",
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
    [
      "Dark paper",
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
  ];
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
        artlessMotion.run(get("#lightbox img"), [
          { opacity: 0.25 },
          { opacity: 1 },
        ]);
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
    const [, title, intro, first, second, test] = lessons[index];
    setPressed("[data-topic]", tabs.children[index]);
    get("#art-question").textContent = title;
    get("#art-intro").textContent = intro;
    get("#art-test").textContent = test;
    pair.replaceChildren();
    for (const [id, heading, body, path, mode] of [first, second]) {
      const figure = document.createElement("figure");
      const stage = document.createElement("button");
      stage.className = "art-stage";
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
  for (const [index, [label]] of lessons.entries()) {
    const b = document.createElement("button");
    b.dataset.topic = index;
    b.textContent = label;
    b.onclick = () => {
      if (current === index) return;
      render(index);
      artlessMotion.enter(pair);
      artlessMotion.enter(get("#art-question").parentElement);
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

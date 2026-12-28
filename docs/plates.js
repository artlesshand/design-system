(() => {
  // Locations use the native 1536 × 1024 artboard, independent of display size.
  const drawings = {
    quay: [
      "The step",
      "A woman steps up onto the quay with a toolbox in her trailing hand.",
      "The front shoe meets the step while the toolbox still hangs over the lower ground. Her free hand reaches ahead.",
    ],
    helm: [
      "At the helm",
      "A pilot stands with his feet apart and grips two spokes of a ship’s wheel.",
      "One hand closes over the top spoke. His other forearm crosses the wheel just above the hub, leaving the centre in view.",
    ],
    buoy: [
      "The fender",
      "A woman seated on the jetty lifts a blue fender by its rope and steadies it with her other hand.",
      "One hand holds the rope taut. The other steadies the fender. Her raised foot braces against the jetty as she leans forward.",
    ],
    wipe: [
      "On deck",
      "A hand presses a white cloth against a blue deck.",
      "The cuts between the fingers taper into the palm. The wide end of the cloth shows where the hand is moving.",
    ],
    line: [
      "Mooring line",
      "A hand pulls an orange rope around a black bollard.",
      "The rope disappears behind the fingers. The straight stretch of orange on either side makes the pull visible.",
    ],
    ring: [
      "Life ring",
      "A blue and white life ring leans against a mooring post.",
      "The blue bands turn around the ring. A single orange fitting catches the black cord where it crosses the post.",
    ],
    gull: [
      "Overhead",
      "A man points at a gull as a woman follows its flight.",
      "The two faces turn up at different angles. The open space between them gives the bird room to pass.",
    ],
    watch: [
      "From the pier",
      "A man rests both hands on a railing and turns to watch a sailboat.",
      "His fingers curl over the rail on either side of his hips. Beyond his right hand, the next horizontal mark is the water beneath the hull.",
    ],
    sail: [
      "Under sail",
      "A small boat with a blue mainsail and an orange pennant cuts across the water.",
      "The mast separates the sails. A long sliver of white runs back from the bow, following the tilt of the hull.",
    ],
    vase: [
      "At the wheel",
      "A seated potter shapes the mouth of a blue vase while supporting its side.",
      "The upper fingers slip inside the neck. The thumb stays outside, just below the lip. The other palm follows the widest part of the vase.",
    ],
    crates: [
      "Packing",
      "A potter kneels to lower a bowl into an open crate.",
      "The raised knee comes up beneath her elbow. Her near hand reaches under the bowl while the other holds the lip.",
    ],
    rim: [
      "The lid",
      "One hand holds a teapot by the handle while the other lifts the lid.",
      "A narrow gap separates the two blue shapes. Close it and the lid is back on the pot.",
    ],
    glaze: [
      "Glazing",
      "A potter steadies a bowl with one hand and brushes the inside with the other.",
      "The brush handle disappears between her fingers. The tip just touches the inside of the bowl.",
    ],
    exchange: [
      "The platter",
      "A man holds up a blue platter for a woman to inspect.",
      "One palm supports the base while the other hand steadies the rim. She holds one wrist behind her back as she leans in.",
    ],
    bowl: [
      "The blue bowl",
      "An empty blue bowl seen from above has a white interior and a narrow reflection on its side.",
      "The dark crescent follows the rim. The white cut runs down the outside, turning with the wall of the bowl.",
    ],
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
      "Four fingers cross the handle. The thumb closes behind it. The black frame carries the pressure to both ends of the roller.",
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
      "A printmaker holds a blue proof at arm’s length. A black loupe sits on the table.",
      "The sheet bows above and below her thumb. The straight edge of the table makes the bend in the paper easier to see.",
    ],
    glass: [
      "Through the loupe",
      "A printer’s loupe magnifies blue dots on a proof.",
      "The blue dots grow in the lens. A white reflection crosses the glass and a second one breaks where the barrel flares.",
    ],
    hang: [
      "Hanging the print",
      "One designer tapes a blue poster in place while another checks its top edge.",
      "The left palm holds the corner flat. The right fingertips smooth the tape while the second designer checks the top edge.",
    ],
    reading: [
      "Reading copy",
      "A woman sits on a bench with a blue booklet open in her hands.",
      "Her elbow rests on the nearer knee. The two shoes sit flat, one a little ahead of the other.",
    ],
    shoot: [
      "The photographer",
      "A kneeling photographer rests one finger on the shutter and cups the lens with his other hand.",
      "The raised knee supports his left elbow. Follow that arm up to the lens, then find his right index finger on the shutter.",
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
      "One palm pins the first sheet to the table. Two fingertips touch the edge of the last sheet to bring the letters into line.",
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
        "M300 1000 H549 M700 1004 H1065 M1178 1001 H1240 M688 512 Q723 565 777 516",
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
        "M515 531 Q542 458 626 488 M594 513 L735 671 M1067 867 L1090 944 L1180 952",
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
      "In the full figure, look at how he holds the camera. In the still life, look at how the lens catches the light.",
      [
        "shoot",
        "When it’s a prop",
        "I turn the camera just enough to show both hands. One index finger bends over the shutter. The other hand cups the lens from below, leaving the glass clear.",
        "M402 158 Q447 88 511 149 M471 305 Q532 369 640 331",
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
        "M439 430 C397 655 573 593 439 430 M843 201 Q961 220 1042 472",
        "light",
      ],
      [
        "shoot",
        "On black",
        "Short white cuts pick out the curls, cuff and heel. A narrow highlight traces the strap. Parts of the back can disappear into the ground because the collar and waist already tell us where the body turns.",
        "M541 95 Q603 3 727 16 M433 439 Q405 573 460 580 M1101 849 Q1180 799 1239 984",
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
        "M506 920 Q562 991 637 985 M801 989 H959",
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
      "Where the eye lands",
      "A lifted chin sends the eye up. A level one takes it straight across the page.",
      [
        "hang",
        "Checking the top edge",
        "Her chin lifts towards the tape. His gaze comes in from the opposite side. Keep the top edge clear between them.",
        "M351 196 L760 64 L1200 133",
      ],
      [
        "inspect",
        "At arm’s length",
        "The printmaker looks across an open stretch of paper. Her raised arm follows the same path a little lower down.",
        "M469 95 L859 95 M509 270 Q608 230 704 185",
      ],
      "Trace the gaze before adding a pupil. At thumbnail size the angle of the face has to do most of the work.",
    ],
    Colour: [
      "Where the orange goes",
      "A small patch of orange can locate a grip. A thinner stroke can carry the eye across a wider space.",
      [
        "ink",
        "Inside the grip",
        "The handle shows above and below the fist. Cover the hand and you can still trace a straight path to the middle of the roller.",
        "M766 424 V827 M706 570 L809 633 M693 625 L794 686",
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
        "The whole sheet",
        "At arm’s length the dots form a triangle. The loupe on the table is barely wider than the printmaker’s hand.",
        "M623 375 L726 245 L821 346 Z M959 502 a65 63 0 1 0 130 0 a65 63 0 1 0 -130 0",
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
        "M586 853 L702 708 M773 620 L807 925 M539 876 L619 923",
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
  const harbour = {
    Weight: [
      "Two ways to balance",
      "I start at the soles. Their height tells me how the shoulders can move.",
      [
        "quay",
        "One step up",
        "Her front foot has landed. The other is still a step below. I let the toolbox hang behind her hip and reach the free arm forward to balance it.",
        "M393 881 H566 M840 1002 H1016 M1006 557 L1023 703",
      ],
      [
        "helm",
        "Holding a course",
        "He needs room to turn the wheel. I set his feet apart and let the lower arm reach past the nearer shoe. The upper arm has room to pull back.",
        "M370 1003 H506 M605 1003 H761 M825 176 L993 418",
      ],
      "Cover the hands. The difference in height between the two shoes still gives away the step.",
    ],
    Hands: [
      "A push and a pull",
      "Follow the back of the hand from the cuff to the first bend in the fingers.",
      [
        "wipe",
        "Pressure across the palm",
        "The thumb opens away from the fingers. I leave a broad piece of cloth showing ahead of the hand so you can see what it’s pressing against.",
        "M647 555 Q684 466 867 461 M658 762 Q755 692 862 770",
      ],
      [
        "line",
        "Tension in the fingers",
        "I turn the grip so you see the length of the fingers before they curl under the rope. The two middle fingers reach lowest.",
        "M485 430 L580 501 L650 700 L600 757 M592 427 L664 466 L744 681 L667 778",
      ],
      "Compare the dark spaces between the fingers. They narrow to fine points on the cloth and open into long wedges around the rope.",
    ],
    Gaze: [
      "How far away is it?",
      "I can place a bird overhead or a boat offshore just by changing the angle of a chin and the space in front of it.",
      [
        "gull",
        "Overhead",
        "His fingertip stops well short of the wing. Her lifted chin completes the gesture from the other side. I keep the space below the gull empty.",
        "M337 247 L786 132 L1155 235 M545 211 L733 150",
      ],
      [
        "watch",
        "Across the water",
        "His feet face the rail. His head turns towards the boat. The gap between his hand and the sail gives us a sense of the distance.",
        "M414 85 L1267 175 M620 508 L1150 421",
      ],
      "Hide the gull or the boat. Where would you put it back?",
    ],
    "Cloth & shoes": [
      "What the hem tells you",
      "When the leg bends, the hem tilts and a little of its underside comes into view.",
      [
        "quay",
        "A raised knee",
        "The trouser leg rounds the knee. Two short cuts point back into the blue. The sloping cuff leaves a narrow ankle above the flat shoe.",
        "M509 573 Q514 540 554 521 M656 616 L541 559 L605 660 M476 769 L574 808",
      ],
      [
        "buoy",
        "A hanging foot",
        "The long fold runs down the shin and stops short of the hem. The shoe hangs past the jetty. I pick out the heel where the two blacks meet.",
        "M669 593 L618 850 M582 878 L687 880 M598 918 Q574 969 622 966 L721 966",
      ],
      "Follow the white cut down the calf. Leave a band of blue before the cuff so the cloth feels whole.",
    ],
    Colour: [
      "A clasp or a length of rope",
      "Vermilion can cover very little paper and still tell you where to look.",
      [
        "ring",
        "A single fastening",
        "Three blue bands turn around the ring. The orange clasp interrupts the rhythm at the top, where the cord would otherwise disappear into the post.",
        "M815 374 L563 682 L943 753 Z M890 298 a56 56 0 1 0 112 0 a56 56 0 1 0 -112 0",
      ],
      [
        "line",
        "A continuous pull",
        "The orange runs behind the fingers and comes out on the far side. I keep it straight until it meets the post, where it bends around the black.",
        "M372 612 L858 736 L1072 779 Q1187 808 1297 784 L1523 825",
      ],
      "At thumbnail size, see whether the accent holds your eye in one place or carries it across the page.",
    ],
    Scale: [
      "How much boat do you need?",
      "The sail has to read from the pier. Up close I can show how it meets the mast.",
      [
        "watch",
        "From the pier",
        "A blue triangle above a low hull is enough to catch his eye. A short strip of water gives the hull somewhere to sit.",
        "M1146 375 L1272 171 L1272 366 Z M1137 422 H1382",
      ],
      [
        "sail",
        "At water level",
        "The lower edge of the sail now has thickness. A sharp cut near the bow follows the rising deck. The small pennant keeps its place above the mast.",
        "M342 786 L904 707 L906 65 M835 800 L1281 699",
      ],
      "Compare the wedges of space between the sail and the hull. Closing them would turn two pieces into one.",
    ],
    "Dark paper": [
      "How much of the wheel can disappear?",
      "Keep an eye on the hands as the paper changes.",
      [
        "helm",
        "The full rim",
        "On white, the dark spokes lead back to the hub. The forearm passes straight across them and the hand breaks the circle.",
        "M689 296 Q781 194 910 252 M1012 376 L1012 453",
        "light",
      ],
      [
        "helm",
        "Broken arcs",
        "Short arcs pick out the rim on black. The spokes taper towards the gaps in the rim, leaving the hands easy to find.",
        "M824 176 L834 233 M942 298 Q981 340 991 383 M981 472 Q967 519 930 551",
        "dark",
      ],
      "Switch on Thumbnails. Look for the white centre of the hub just below the forearm.",
    ],
  };
  const pottery = {
    Weight: [
      "How low is the work?",
      "I place the bowl or the vase first. Its height tells me where to put the potter’s knees.",
      [
        "crates",
        "Down to the floor",
        "The crate is low enough for her to rest one knee on the floor. Her other foot comes forward, just short of the box. There’s room between the two supports for her weight to shift.",
        "M180 991 H426 M482 998 H687 M707 995 H1189",
      ],
      [
        "vase",
        "Level with the wheel",
        "His lower elbow rests just above his thigh. The other arm reaches across at shoulder height so his fingers can dip inside the vase.",
        "M270 700 Q381 731 517 708 M651 521 L929 526 M520 995 H724 M819 990 H1021",
      ],
      "Look at the heights of the seat and the wheel. The small difference between them sets the angle of his back.",
    ],
    Hands: [
      "The hand that stays still",
      "One hand keeps the pot steady while the other does the delicate work.",
      [
        "rim",
        "Lift the lid",
        "The lower thumb rests along the handle. The fingers curve into the opening at different heights. Above them, two fingertips pinch the knob and lift the lid clear of the rim.",
        "M730 386 a88 72 0 1 0 176 0 a88 72 0 1 0 -176 0 M478 668 Q480 769 442 826 M648 547 Q812 558 991 547",
      ],
      [
        "glaze",
        "Turn the brush",
        "The far thumb hooks inside the rim. Look for the small gap under the bent index finger of the brush hand. It shows where the fingers meet the shaft.",
        "M573 228 L644 376 M861 411 a57 72 0 1 0 114 0 a57 72 0 1 0 -114 0",
      ],
      "Cover the hand that holds the pot. Notice how much harder it is to judge the pressure of the other hand.",
    ],
    Gaze: [
      "Looking at the rim",
      "A shallow platter brings two heads together. A tall vase keeps the potter upright.",
      [
        "exchange",
        "Two opinions",
        "He raises the platter to meet her gaze. She leans in with her hands behind her back. The broad gap above the dish lets you follow both looks.",
        "M507 112 L706 270 L923 183",
      ],
      [
        "vase",
        "Checking the neck",
        "His gaze meets the fingers at the mouth of the vase. The strip of paper above his wrist keeps that sightline clear.",
        "M785 167 L993 295 M946 310 Q1014 322 1069 303",
      ],
      "Cover the orange mark on the platter. Both faces should still lead you to the dish.",
    ],
    "Cloth & shoes": [
      "Where the cloth gathers",
      "Look at the length of the white cuts on the thigh and behind the knee.",
      [
        "vase",
        "Over the thigh",
        "A long fold runs almost the length of his thigh. At the knee it changes direction and comes down towards the near ankle. The blue holds together around the bend.",
        "M443 659 L747 538 L579 833 M539 890 L689 896",
      ],
      [
        "crates",
        "Under the knee",
        "The fabric bunches into short folds above the foot tucked behind her. I give that shoe a steep angle and leave the front one flat.",
        "M406 943 L318 875 L427 897 M89 977 L184 861 M490 997 H685",
      ],
      "Compare the two heels in the kneeling pose. The raised one tells you which way the hidden ankle bends.",
    ],
    Colour: [
      "Where the blue ends",
      "The white inside the bowl does two jobs. It shows where the brush lands and how the rim turns.",
      [
        "glaze",
        "Under the brush",
        "The white opening lets the black brush tip show. The orange handle disappears into the fingers and picks up again just below them.",
        "M573 228 L644 376 M627 372 Q790 408 911 372",
      ],
      [
        "bowl",
        "Light on the glaze",
        "The black crescent sits just inside the lip. On the outside I cut a sliver of white into the blue. It starts wide and tapers as the bowl curves away.",
        "M270 381 C323 199 861 177 1112 252 M267 477 Q336 658 508 777",
      ],
      "Cover the white cut on the left. The bowl keeps its volume, but the glaze loses its shine.",
    ],
    Scale: [
      "A bowl in the hands and on its own",
      "When I take the hands away, I need another way to describe the curve of the bowl.",
      [
        "crates",
        "Between two hands",
        "The lower fingers curve under the bowl. Above them, the thumb slips inside the rim while four fingers follow the outer wall.",
        "M807 683 Q883 766 943 723 M1014 520 Q1092 539 1054 662",
      ],
      [
        "bowl",
        "Above the rim",
        "From higher up, I can see more of the white interior. The blue follows the rim all the way round, then narrows to a low, flat base.",
        "M242 353 C242 120 1292 120 1292 353 M242 353 C242 557 1292 557 1292 353 M553 873 Q770 903 976 873",
      ],
      "Compare the width of the opening with its height. A small change in that ratio moves the viewer.",
    ],
    "Dark paper": [
      "What holds the pose together?",
      "The sleeve can disappear into black as long as you can still follow the reach from shoulder to bowl.",
      [
        "crates",
        "The spaces between",
        "A triangle of paper separates the sleeves. A second opening sits between the elbow and the waist. Together they show how far she bends forward.",
        "M632 393 L665 505 L748 481 Z M445 570 L547 469 L592 543 Z",
        "light",
      ],
      [
        "crates",
        "The places to keep",
        "I keep the curve of the shoulder, a glint at the elbow and the light forearms. The top of the crate still passes just below the bowl.",
        "M327 473 Q362 377 494 251 M579 480 Q582 545 637 559 M719 780 H1181",
        "dark",
      ],
      "Follow the lower forearm back from the bowl. The cut at the elbow should help you find the shoulder.",
    ],
  };
  // Cropped subjects should meet the frame. Keep breathing room around whole figures.
  const fullBleed = new Set([
    "crease",
    "thread",
    "glass",
    "ink",
    "hang",
    "line",
    "wipe",
    "ring",
    "rim",
    "buoy",
  ]);
  const series = { print: printShop, studio, harbour, pottery };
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
    get("#lightbox img").src = file(opened, mode);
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
  // Keep the same focus targets while a topic, series or paper changes.
  const template = get("#art-study");
  pair.append(
    template.content.cloneNode(true),
    template.content.cloneNode(true),
  );
  function updateStudy(figure, [id, heading, body, path, mode]) {
    const stage = figure.querySelector("button");
    const image = stage.querySelector("img");
    stage.classList.toggle("full-bleed", fullBleed.has(id));
    stage.dataset.paper = mode || (dark() ? "dark" : "light");
    stage.setAttribute(
      "aria-label",
      "Open " + drawings[id][0] + ", " + heading,
    );
    stage.onclick = () => enlarge(id, mode);
    image.src = file(id, mode);
    image.alt = drawings[id][1];
    for (const line of stage.querySelectorAll("path"))
      line.setAttribute("d", path);
    figure.querySelector("h4").textContent = heading;
    figure.querySelector("p").textContent = body;
  }
  function render(index, animate = false) {
    current = index;
    const [title, intro, first, second, test] = collection[topics[index]];
    setPressed("[data-topic]", tabs.children[index]);
    get("#art-question").textContent = title;
    get("#art-intro").textContent = intro;
    get("#art-test").textContent = test;
    updateStudy(pair.children[0], first);
    updateStudy(pair.children[1], second);
    // Keep the hit targets still while the new drawings enter.
    if (animate) {
      for (const sheet of pair.querySelectorAll(".art-stage > span")) {
        artlessMotion.refresh(sheet);
      }
    }
  }
  for (const button of all("[data-series]")) {
    button.onclick = () => {
      const next = series[button.dataset.series];
      if (collection === next) return;
      collection = next;
      setPressed("[data-series]", button);
      render(current, true);
    };
  }
  for (const [index, label] of topics.entries()) {
    const b = document.createElement("button");
    b.dataset.topic = index;
    b.textContent = label;
    b.onclick = () => {
      if (current === index) return;
      render(index, true);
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
  get(".art-lead").onclick = () => enlarge("letterform");
  document.addEventListener("themechange", () => render(current));
  render(0);
})();

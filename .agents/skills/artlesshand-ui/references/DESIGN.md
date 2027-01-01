---
version: "alpha"
name: "Artless System"
description: "Editorial design for print and screen with a Fractured Light Studios variation."
colors:
  primary: "#0000FF"
  light:
    signature: "#0000FF"
    pressed: "#1919B0"
    ink: "#111111"
    paper: "#FFFFFF"
    surface: "#F8F8F8"
    muted: "#555555"
    accent: "#FF4B00"
    error: "#AD241D"
    success: "#246344"
    link: "#0000FF"
    control: "#909090"
    field: "#E7E8ED"
    soft: "#EDEDEE"
    info-surface: "#E1E6FF"
    error-surface: "#FFF1EF"
    success-surface: "#EDF8F0"
    warm-surface: "#FFF1EA"
  dark:
    signature: "#0000FF"
    pressed: "#1919B0"
    ink: "#FAFAFA"
    paper: "#111115"
    surface: "#1D1D23"
    muted: "#BEBEC8"
    accent: "#FF4B00"
    error: "#FF9D90"
    success: "#82DEAC"
    link: "#99ADFF"
    control: "#81818A"
    field: "#33343E"
    soft: "#303039"
    info-surface: "#283563"
    error-surface: "#391F23"
    success-surface: "#163529"
    warm-surface: "#39261E"
  fls:
    primary: "#0432FF"
    accent: "#FF4B23"
typography:
  display:
    fontFamily: "Roboto Serif"
    fontSize: "96px"
    fontWeight: 500
    lineHeight: 0.98
  heading:
    fontFamily: "Roboto Serif"
    fontSize: "32px"
    fontWeight: 500
    lineHeight: 1.3
  body:
    fontFamily: "Open Sans"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  field-label:
    fontFamily: "Roboto Serif"
    fontSize: "17px"
    fontWeight: 550
    lineHeight: 1.4
  label:
    fontFamily: "Open Sans"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.4
  document-title:
    fontFamily: "Roboto Serif"
    fontSize: "35px"
    fontWeight: 500
    lineHeight: 1.3
  document-heading:
    fontFamily: "Roboto Serif"
    fontSize: "23px"
    fontWeight: 500
    lineHeight: 1.3
  studio-heading:
    fontFamily: "Raleway"
    fontSize: "48px"
    fontWeight: 600
    lineHeight: 1.06
  studio-closing-title:
    fontFamily: "Raleway"
    fontSize: "clamp(2.25rem, 5cqi, 4.75rem)"
    fontWeight: 600
    lineHeight: 1.09
  studio-action:
    fontFamily: "Raleway"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.3
  studio-nav:
    fontFamily: "Raleway"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.3
rounded:
  control: "0px"
  checkbox: "5px"
  radio: "10px"
spacing:
  space-1: "4px"
  space-2: "8px"
  space-3: "12px"
  space-4: "16px"
  space-6: "24px"
  space-8: "32px"
  space-12: "48px"
  space-16: "64px"
  target-min: "44px"
motion:
  press:
    duration: "100ms"
    timingFunction: "cubic-bezier(0.24, 0.46, 0.32, 1)"
  change:
    duration: "180ms"
    timingFunction: "cubic-bezier(0.24, 0.46, 0.32, 1)"
  enter:
    duration: "220ms"
    timingFunction: "cubic-bezier(0.24, 0.46, 0.32, 1)"
  fls-face:
    duration: "160ms"
    timingFunction: "cubic-bezier(0.2, 0, 0, 1)"
  fls-edge:
    duration: "240ms"
    timingFunction: "cubic-bezier(0.2, 0, 0, 1)"
  fls-entrance:
    duration: "480ms"
    timingFunction: "cubic-bezier(0.2, 0.7, 0.2, 1)"
  fls-panel:
    duration: "420ms"
    timingFunction: "cubic-bezier(0.4, 0, 0.2, 1)"
components:
  button-primary:
    backgroundColor: "{colors.light.ink}"
    textColor: "{colors.light.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: "50px"
  button-secondary:
    backgroundColor: "{colors.light.info-surface}"
    textColor: "{colors.light.link}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: "50px"
  button-disabled:
    backgroundColor: "{colors.light.soft}"
    textColor: "{colors.light.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: "50px"
  field:
    backgroundColor: "{colors.light.field}"
    textColor: "{colors.light.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    height: "56px"
  field-focus:
    backgroundColor: "{colors.light.info-surface}"
    textColor: "{colors.light.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    height: "56px"
  field-error:
    backgroundColor: "{colors.light.error-surface}"
    textColor: "{colors.light.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    height: "56px"
  button-primary-hover:
    backgroundColor: "{colors.light.signature}"
    textColor: "{colors.light.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: "50px"
  inline-link:
    textColor: "{colors.light.link}"
    typography: "{typography.body}"
  checkbox:
    backgroundColor: "{colors.light.paper}"
    rounded: "{rounded.checkbox}"
    height: "20px"
  radio:
    backgroundColor: "{colors.light.paper}"
    rounded: "{rounded.radio}"
    height: "20px"
  choice-ring:
    backgroundColor: "{colors.light.control}"
    height: "2px"
  checkbox-selected:
    backgroundColor: "{colors.light.link}"
    rounded: "{rounded.checkbox}"
    height: "20px"
  radio-dot:
    backgroundColor: "{colors.light.link}"
    rounded: "{rounded.radio}"
    height: "10px"
  keyboard-focus:
    backgroundColor: "{colors.light.link}"
    height: "2px"
  accent-mark:
    backgroundColor: "{colors.light.accent}"
  message-review:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.ink}"
    typography: "{typography.body}"
    padding: "{spacing.space-6}"
  feedback-success:
    backgroundColor: "{colors.light.success-surface}"
    textColor: "{colors.light.success}"
    typography: "{typography.body}"
    padding: "{spacing.space-4}"
  feedback-warm:
    backgroundColor: "{colors.light.warm-surface}"
    textColor: "{colors.light.ink}"
    typography: "{typography.body}"
    padding: "{spacing.space-4}"
  feedback-info:
    backgroundColor: "{colors.light.info-surface}"
    textColor: "{colors.light.ink}"
    typography: "{typography.body}"
    padding: "{spacing.space-4}"
  feedback-error:
    backgroundColor: "{colors.light.error-surface}"
    textColor: "{colors.light.error}"
    typography: "{typography.body}"
    padding: "{spacing.space-4}"
  button-primary-dark:
    backgroundColor: "{colors.dark.ink}"
    textColor: "{colors.dark.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: "50px"
  button-secondary-dark:
    backgroundColor: "{colors.dark.info-surface}"
    textColor: "{colors.dark.link}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: "50px"
  button-disabled-dark:
    backgroundColor: "{colors.dark.soft}"
    textColor: "{colors.dark.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: "50px"
  field-dark:
    backgroundColor: "{colors.dark.field}"
    textColor: "{colors.dark.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    height: "56px"
  field-focus-dark:
    backgroundColor: "{colors.dark.info-surface}"
    textColor: "{colors.dark.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    height: "56px"
  field-error-dark:
    backgroundColor: "{colors.dark.error-surface}"
    textColor: "{colors.dark.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    height: "56px"
  button-primary-hover-dark:
    backgroundColor: "{colors.dark.signature}"
    textColor: "{colors.light.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: "50px"
  inline-link-dark:
    textColor: "{colors.dark.link}"
    typography: "{typography.body}"
  checkbox-dark:
    backgroundColor: "{colors.dark.paper}"
    rounded: "{rounded.checkbox}"
    height: "20px"
  radio-dark:
    backgroundColor: "{colors.dark.paper}"
    rounded: "{rounded.radio}"
    height: "20px"
  choice-ring-dark:
    backgroundColor: "{colors.dark.control}"
    height: "2px"
  checkbox-selected-dark:
    backgroundColor: "{colors.dark.link}"
    rounded: "{rounded.checkbox}"
    height: "20px"
  radio-dot-dark:
    backgroundColor: "{colors.dark.link}"
    rounded: "{rounded.radio}"
    height: "10px"
  keyboard-focus-dark:
    backgroundColor: "{colors.dark.link}"
    height: "2px"
  accent-mark-dark:
    backgroundColor: "{colors.dark.accent}"
  message-review-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.ink}"
    typography: "{typography.body}"
    padding: "{spacing.space-6}"
  feedback-success-dark:
    backgroundColor: "{colors.dark.success-surface}"
    textColor: "{colors.dark.success}"
    typography: "{typography.body}"
    padding: "{spacing.space-4}"
  feedback-warm-dark:
    backgroundColor: "{colors.dark.warm-surface}"
    textColor: "{colors.dark.ink}"
    typography: "{typography.body}"
    padding: "{spacing.space-4}"
  feedback-info-dark:
    backgroundColor: "{colors.dark.info-surface}"
    textColor: "{colors.dark.ink}"
    typography: "{typography.body}"
    padding: "{spacing.space-4}"
  feedback-error-dark:
    backgroundColor: "{colors.dark.error-surface}"
    textColor: "{colors.dark.error}"
    typography: "{typography.body}"
    padding: "{spacing.space-4}"
  studio-emphasis:
    textColor: "{colors.fls.primary}"
    backgroundColor: "{colors.light.paper}"
    typography: "{typography.studio-heading}"
  studio-accent-mark:
    backgroundColor: "{colors.fls.accent}"
  fls-button-primary:
    backgroundColor: "{colors.light.ink}"
    textColor: "{colors.light.paper}"
    typography: "{typography.studio-action}"
  fls-button-outline:
    backgroundColor: "{colors.light.paper}"
    textColor: "{colors.light.ink}"
    typography: "{typography.studio-action}"
  fls-button-white:
    backgroundColor: "{colors.light.paper}"
    textColor: "{colors.light.ink}"
    typography: "{typography.studio-action}"
  fls-button-closing:
    backgroundColor: "{colors.light.paper}"
    textColor: "{colors.light.ink}"
    typography: "{typography.studio-action}"
  fls-button-nav:
    backgroundColor: "{colors.light.ink}"
    textColor: "{colors.light.paper}"
    typography: "{typography.studio-nav}"
  fls-button-submit:
    backgroundColor: "{colors.light.ink}"
    textColor: "{colors.light.paper}"
    typography: "{typography.studio-action}"
  fls-button-hover:
    backgroundColor: "{colors.fls.primary}"
    textColor: "{colors.light.paper}"
  fls-button-closing-hover:
    backgroundColor: "{colors.light.ink}"
    textColor: "{colors.light.paper}"
  fls-closing:
    backgroundColor: "{colors.fls.primary}"
    textColor: "{colors.light.paper}"
    typography: "{typography.studio-closing-title}"
---

## Overview

Artless System is Farzan Balkani’s design system for product interfaces, working papers and editorial illustration. The test is a thumbnail. Can you still see the title, the thing being discussed and the next action? Fix scale and space before adding colour.

The logo is [Farzan Balkani’s handwritten name](https://artlesshand.github.io/design-system/assets/farzan-balkani.svg) alone. Preserve its proportions and lettering. Use signature blue (#0000FF) on light backgrounds and white (#FFFFFF) on dark backgrounds. Keep Artless System as the page title.

Start with Artless System for personal work. Choose **FLS** for Fractured Light Studios or an explicit studio brief. Keep the project’s content, framework, language and behaviour. The examples demonstrate a visual system. Their copy, client names, numbers and images belong to those examples.

## Colors

White paper, near-black ink and saturated blue. Blue marks a decision, a link, a selected item or the largest coloured plane in a drawing. The orange detail should fit under a fingertip. Use it for a full stop or a piece of tape. Error messages have their own ink and plain-language text.

Use the light or dark group as a complete set. Use **link** on **paper** for interactive text and focus. Keep **signature** for filled graphic shapes and white-on-blue actions. A dark page uses lighter link text. Keep the same white paper in both themes for gallery studies. Never invert the drawing. Use **field** for text entry and **control** for unselected checkboxes and radio buttons.

FLS uses the studio blue and warmer orange under **fls**. Printed panels keep their white paper in both themes. The illustrated closing section uses a transparent figure on studio blue. The [FLS comparison](https://artlesshand.github.io/design-system/guide.html#fls) shows the same words in both identities.

## Typography

On screen, use Roboto Serif 500 for interface titles and Open Sans for reading and controls. Emphasise one meaningful word in blue italic. A long heading may need a quieter style. Let it wrap naturally before shrinking it. Reserve the large display for a short opening line. Body copy works best at 55–70 characters per line. FLS uses Raleway 600 for headlines and Raleway for its studio interface.

### Documents and proposals

Use Roboto Serif throughout the two [document templates](https://artlesshand.github.io/design-system/guide.html#documents). Use #0000FF on white. Choose which level carries the blue according to how people will read the document.

- A working paper uses a black 23 pt bold subject and an italic second line at the same size. The argument unfolds through blue 17 pt sections and black 13 pt subheads. Set the 11 pt body at 1.15 spacing with 72 pt margins on US Letter.
- A proposal uses a blue 28 pt title and black 18 pt italic service line. Number the dark 15 pt sections, with 12 pt subheads. Use an 11 pt body at 1.5 spacing and a native table for milestones and fees. On US Letter allow 50 pt above and below, 59 pt on each side.

Keep the source beside the claim. Preserve local type and script in a supplied template. See the [typesetting guide](https://artlesshand.github.io/design-system/assets/documents.md) for print settings, partnership pitches, audit reports and Persian text.

## Layout

Space starts at 4px. Allow 8px between a label and its field, 24px between related controls and 64px between major sections. A wide showcase uses up to 1344px with 6% side margins. The illustrated landing page opens with a full-width title. At phone sizes, break the title between words and keep the whole drawing below the introduction. Give the [component catalogue](https://artlesshand.github.io/design-system/components.html) its own page so the reading order stays intact.

On a phone, show each example at the available width. Keep the component picker and expand control in one row. Offer size presets only on a wide screen and only when they fit. Keep the reading order intact. Collapse a crowded header into a labelled menu. Give standalone actions at least 44px of width and height and keep field text at 16px. Check at 320px, 390px, 768px and a wide desktop size. Keep long words, keyboard focus, open errors and the last row in view.

### FLS illustrated closing section

Use the [illustrated close](https://artlesshand.github.io/design-system/guide.html#fls-closing) when a studio page ends with one clear next step. Run studio blue `#0432FF` edge to edge in both themes. The question leads, the action comes next and the drawing balances the right side. Check that order at thumbnail size.

- **Copy.** Start 8% in from the left. Align a short uppercase context line, a two-line question, a narrower explanation and one white cut-paper action. Omit the context line if it repeats the question. Use white Raleway, 14px at 600 for context, about 5% of the section width at 600 for the question and 20px on a 34px line for the explanation. Keep the button label level in black at 700 with a warm orange edge.
- **Space.** At 1352px wide allow about 48px above and below the content and 30px between blocks. Give the title up to 52% of the section and the paragraph about 390px. Let the words wrap and the section grow. Keep the stretch of blue between the question and the figure empty.
- **Figure.** Centre the visible silhouette near 78% across and halfway down. Aim for roughly one sixth of the section width and two thirds of its height in the desktop example. Measure the visible ink separately from the transparent canvas. Keep the hair, shoes and any support in view. Use solid white and black with one tiny orange detail. The background supplies the blue.
- **Narrow screens.** Below 48rem of available width, stack the complete illustration below the action. Use 6% side margins, keep the copy left aligned and centre the art. Check the button focus ring and long words at 320px. Preserve the reading order when the copy changes.

Use [the section styles](https://artlesshand.github.io/design-system/assets/fls-closing.css) with the FLS button styles. Bring the project’s own question, destination and artwork. Keep this pattern specific to the closing invitation.

## Elevation & Depth

Use whitespace and changes of paper tone to group content. Align related rows and leave a larger gap between groups. Omit decorative dividers. Avoid repeated panels inside panels. Reserve a dim backdrop for a modal or sheet and return focus to its trigger on dismissal.

## Shapes

Keep buttons, fields and switches square. Reserve circular controls for radio buttons. Give checkboxes gently rounded corners. Use a quiet rectangular action with an upright label. Give text links a heavier weight. Use the info surface and link colour for secondary actions. Omit decorative arrows, fake browser frames, routine pills, raised card grids and ornamental gradients.

The [FLS buttons](https://artlesshand.github.io/design-system/guide.html#fls-buttons) use two cut paper shapes behind an upright Raleway 700 label. Pair black with an outlined alternative on white. Use a white face on black or blue. On blue the white face turns black on hover. Desktop navigation uses a 15px label and the full-width form button keeps the regular 20px label.

### Illustration

**Simple, sexy and sharp** is the Artless illustration DNA.

- **Simple.** Give one action room to breathe. Keep the silhouette clear at thumbnail size. Keep the small gap that shows how the fingers grip a handle, and lose the furniture behind it.
- **Sexy.** Give adult figures presence through gaze, stance and the cut of their clothes. A singer lifting her chin in a crisp shirt can carry as much allure as a dancer in an open-back dress. Let the weight settle naturally through the hips and feet. Keep each person's proportions believable.
- **Sharp.** Let long, clean edges change direction decisively at a cuff, collar or hem. Cut a narrow wedge of light into the cloth where it pulls across a bent knee. Every cut should explain a fold, overlap or reflection. A bowl can keep its round lip and a sliver of white that tapers to a point inside it.

#### Read the approved drawings

The 201 studies give the figure height and leave space beside it. The marks typically span about nine tenths of the page height and two thirds of its width. Let the action set the margins. In 24 a very small lighthouse holds the far side of the page. In 86B the figure and rose need only a narrow central strip.

Look for contrasts in the pose. In 98 one arm takes weight while the other rests on the hip. The tied shirt and the hair respond to the fan. In 106 the short blue dress keeps the dancers’ long opposing steps visible. In 97 the sweep of the train carries the movement. Fit the cut to the gesture and preserve the natural width of the waist, thigh and calf.

#### Compose from the brief

For a new collection, favour complete, spacious scenes. Keep the theme and invent a new action. Pull back until the feet, furniture and working edges fit with clear paper around them. Use the open distance between a person and a second shape to carry the gaze. Check prop scale against the hand or body before making a small object the focal point. A tiny spot of orange can direct attention to a flower in a palm-sized vase.

Start without the sample images. Write a single sentence naming who does what, what resists or supports the action, and exactly where they touch. Choose the instant when the force is easiest to see. Decide where the viewer stands. A profile opens up a stride. A view over the shoulder lets the viewer follow a look. A view from above can separate two overlapping grips.

Block the subject in three masses. Place the darkest shape first, balance it with a generous area of blue, then carve out the light that makes the gesture readable. Leave a channel of clear paper along a sightline or between the moving limb and the trunk. Give the action room in the direction it travels. A stool, step or short plane can explain the weight of a whole figure. Leave out the rest of the room.

For a new commission sketch two different arrangements in words. Change the support, the camera position and the action of the hands. Choose the arrangement that explains this particular task most clearly. Only now consult a study to resolve a question of technique. Compare the large silhouette, line of sight, points of contact, prop placement and crop. If an existing drawing would fit after a mirror, costume change or object swap, restage it.

For an abstract idea, show a consequence. A level tray, a narrow glass stem and a long stride make balance visible. A second subject earns its place when the first person responds to it. Cover the caption and ask what would change in the next second. If the only answer is that someone looks at a symbol, try a more specific action.

For a local edit, preserve the approved composition. For a redraw, begin on fresh paper and change the staging that caused the problem. For sharpening, keep the gesture and reshape a few edges. Find the pulling seam, break the direction of the fold there and taper it back into the cloth. Leave a quiet plane beside it. Avoid global edge filters, repeated slash marks and angular joints.

#### Ink and paper

| Material | How to draw it |
| --- | --- |
| White paper | Let the ground run into the cheek, forearm or shirt opening. Keep skin flat. A wedge of black at an overlap can make a wrist visible again. |
| Black ink | Join hair, top or equipment into broad quiet shapes. Keep a clean break at the neck or wrist if the action needs it. Use solid black for the shoes. |
| Ultramarine `#0000FF` | Carry one uninterrupted field through the hips, knee and cuff, or across the main face of an object. Leave enough unbroken blue for the shape to hold at thumbnail size. |
| Vermilion `#FF4B00` | Optional. Put it on a physical detail worth finding, such as the catch that opens a case. Keep it small enough that removing it leaves the action clear. |

Use adjacent fills to make an edge. Where like colours meet, open a narrow gap or insert a tapered cut that thickens near the overlap and runs out as the forms separate. End the mark there. Keep the outside contour quiet, with longer straights under tension and rounder changes of direction over joints. Reserve the sharpest points for folds, light and the spaces between things. Draw a fine black contour where white skin meets white paper. Use heavier black at a loaded wrist or under a jaw. Avoid a uniform border around every shape, grey modelling, gradients, cast shadows, surface grain and decorative fragments. A local pattern belongs only where it describes the subject itself.

Use blue as the main colour by default. Two approved exceptions, 86B and 104, give the dress a large field of vermilion and keep the rest of the composition restrained. F1–F3 use black, white and a small warm detail so the page can supply the studio blue.

#### People, hands and objects

- **Stance.** Trace the load from the shoulders through the pelvis to the supporting foot, seat or knee. Set the near and far feet on the same ground plane unless the scene includes a change in height. Trace each knee through the ankle to the toes. A head can turn towards a subject while the feet stay planted. Let one shoulder lead a reach. Keep the elbow, wrist and hand on a plausible path.
- **Face.** Cut a small light profile out of solid hair. A brow, a dark eye and a short turn at the nose or mouth usually suffice. Aim the head and pupil at the same place. Give people distinct builds, posture and hair silhouettes. Keep adult proportions.
- **Grip.** Give each working hand a visible job. Trace both arms from sleeve to wrist. If one hides the other, turn the subject until the two grips separate. For example, show the finger on the shutter and the palm under the lens. A pinch needs two opposing pads and air behind them. A palm presses with relaxed, slightly staggered fingers. A fist turns around an object, with the thumb crossing the curled fingers. In close views, show the long plane from wrist to knuckles and the first bend of each finger. Turn a grip slightly sideways if the fingers shorten into a row of ovals. Stagger the ends and run sharp tapered gaps between them. Keep the pads gently rounded. Check the hidden digits as well as the visible ones. A fingertip can disappear behind a rim only where that rim crosses its path. For a heavy dish, place the base on the palm first, then bring the fingers around its side. Avoid detached fingertips, mitten ends and rows of nail marks.
- **Joints.** Set the contact first. Work back from the finger pad to the knuckles and wrist. A loaded fingertip flattens slightly. Show the contact that resists the pull. When lifting a lid, for instance, let the flared edge of the knob rest on the thumb. Let the unused fingers overlap and bend at different angles. On a curved surface, stagger the bends so the grip describes the object even when its outline disappears.
- **Scale and pressure.** Compare both palms at the same depth. An adult’s open hand, wrist to middle fingertip, is roughly the length of their face from chin to hairline. Allow for foreshortening. A relaxed hand follows the surface under it. If the wrist has to buckle to reach, move the work closer or change the pose.
- **Cloth and shoes.** Dress the person for the action. Blue can sit on a jacket, a dress or the work itself. A fitted evening dress, an open back or a moving hem can define the silhouette at a gallery or performance. Let folds start at a bend or a pull and end inside the cloth. Use closed lace-ups with a clear instep for a tailored suit. Check the heel and forefoot against the ground, including on heels.
- **Objects.** Identify the working edge, opening or joint. Keep its perspective consistent with the supporting plane. Check that a base touches its vessel and that anything shown being packed fits through the opening of its container. Show depth with overlap, one dark recess or a light cut. When the object recedes, lose the fittings first. Preserve the shape that tells us what it does.

The smallest details worth keeping explain the action. A sliver of white beside a pupil tells us where someone looks. The gap between finger and thumb shows how tightly they pinch. The flat foot of a pot tells us where its weight lands. Check these details again after every change of pose, scale or paper.

A hand changes shape with the surface it touches. See the flat palms in 88, the fingers curled around a seat in 105 and the two grips on a single broom handle in 51. Draw the support first and turn the hand around it. Check the scale and style of the hand against the face before adding any interior detail.

Read both arms independently. In a carrying pose, centre the load over the open palm, show the pads meeting the underside and let the forearm rise towards it. The free hand has its own weight. Let it trail in clear air or settle against a contrasting hip. Check the silhouette of each hand with the interior marks covered. If a handle stretches the arm, move the object closer before changing the fingers.

#### Library and checks

Use the [illustration library](https://artlesshand.github.io/design-system/guide.html#illustrations) for finished artwork. Each study has one approved 1536 × 1024 drawing. Keep the full frame and white paper in the gallery. For artwork placed directly on a coloured section, mask the surrounding paper and open gaps while preserving white details inside the figures. Study 02 on the homepage lets the grey background show through the ring. In the FLS closing section the page masks the paper around the archivist in F2 so the blue field surrounds the figure. Use studio blue `#0432FF` and orange `#FF4B23` for FLS.

At 144px wide, name the action and locate the support. If either is unclear, change the silhouette or open a gap. At full size trace each finger to the wrist and each tool to its contact. Check the actual phone layout with the complete gesture in view. Use a deliberate close study when the grip itself is the subject. Crop through a forearm or surface, clear of joints, contact and fingertips. Write alt text that names the action.

The library contains 201 drawings across 18 series, including Studio, After hours, AI, Customer experience, Games, UAE, Europe and FLS. Search by number, title or action. Guides mark the limits of the ink against the centre of the page. Use the [art direction notes](https://artlesshand.github.io/design-system/assets/art-direction.md) to compare gestures across settings.

## Icons

Use [Artless System icons](https://artlesshand.github.io/design-system/guide.html#icons) for familiar actions. Keep text for decisions such as saving a proof. Use a 20px SVG in a 44px target, with a visible focus ring and an accessible name on the control. Keep symbols out of text and CSS content. Reserve movement for the control under the pointer or keyboard focus.

## Motion & Micro-interaction

Show the new state on the first frame. Turn the disclosure chevron with its content, switch the sort direction with the rows and confirm a copy only after it succeeds. Let a second tap reverse the action. Keep the same form, focus and scroll position when expanding a preview.

Use the smallest movement that explains the change. Keep reading text at full opacity. A resting page stays still. Use the shared easing curve for one continuous movement with no delay, bounce or overshoot.

| Interaction | What moves | Time |
| --- | --- | --- |
| Button or action link | Reveal the blue primary fill from the left on hover or keyboard focus. Keep the type steady until press, then lower it 2px inside a fixed target. | Press immediately, settle small colour changes in 100ms and movement in 180ms |
| Field | Show the focus ring immediately. Tint the field and lift its label 3px. Move a correction 10px into place. | 180ms |
| Checkbox, radio or switch | Reveal the tick from the left, grow the dot from its centre or slide the thumb 22px. | 180ms |
| Filter, page or mobile tab | Move the 6px square under the chosen label. Results enter 24px from that direction, or 16px below 480px wide. On a wrapped row, grow the square in place. | 180ms |
| Sort or filter rows | Keep project identity and selection. Move remaining rows from their previous positions. | 180ms |
| Accordion, sheet or mobile menu | Measure the new height and turn the chevron. Reverse from the current height if interrupted. | 180ms |
| Message, local preview or dialog | Lift new content 10px. A dialog moves 12px with its backdrop. Restore focus immediately on close. | 180ms |
| Editorial entrance | Rise once by 12px. Only artwork fades from 70% opacity. | 220ms |

Keep inputs, filters and drafts mounted. Let the thumb and the typed value follow the user directly. Avoid replaying an entrance on a local edit. Use [Quarter speed in Components](https://artlesshand.github.io/design-system/components.html?view=navigation) to inspect a transition.

An FLS button moves its lower edge over 240ms. Allow 160ms for a face change when the label stays light. When foreground and background exchange lightness, swap both colours in one frame. Keep the edge moving. FLS uses a slower entrance from 10px below and a 420ms crossfade between registered drawings. The studio comic holds each pose for three seconds and its final pose for 4.2 seconds. Apply this pace only to a sequence. Avoid bounce, parallax and permanent loops on reading surfaces.

With reduced motion, show the final state immediately. Keep the same text and focus destination. Offer manual steps for a comic. [Try the motion examples](https://artlesshand.github.io/design-system/guide.html#motion).

## Voice & Content Strategy

Name what the reader can find or do. A download heading should identify the files. Leave counts to results and progress indicators. Remove numbered chapter tags, slash-separated captions and labels that repeat a heading. Use numbers when they help someone follow steps, refer to a proposal clause or compare measurements. Name the decision. Replace a claim like “A better journey” with the concrete question “Can a return flight and a hotel stay share a calendar?” Use sentence case, short verbs and errors that tell the reader how to recover. Preserve supplied evidence and distinguish an illustrative scenario from reported results. Write examples as working pages. Keep design advice outside the example. Show one outcome at a time. A preview that offers to save a draft must let the reader retrieve it.

## Components

- [Actions](https://artlesshand.github.io/design-system/library.html?view=components) use one primary per decision. Use link text on the info surface for the secondary action. Keep a visible focus ring outside the edge.
- [Fields](https://artlesshand.github.io/design-system/library.html?view=fields) use a 17px Roboto Serif label above the field. Use a flat field fill with no resting border. On focus, tint the fill and turn the label blue. Use a 3px inset accent on pointer focus and a 2px inset ring for keyboard focus. Keep the label stable when a hint, count or error changes. In high contrast, show control boundaries. Mark errors with a tinted fill and a specific correction below the field. Connect hints and errors to the field. Identify the first invalid field and preserve entered values.
- Use an empty 20px box with 5px corners for each independent choice. Selection fills the box with blue and reveals a check. A short bar indicates a partial selection. For mutually exclusive options, use a 20px circular radio button with a central dot when selected. Keep both silhouettes distinct even when empty, disabled or viewed in greyscale. Give the full label a 44px tap target.
- [Data](https://artlesshand.github.io/design-system/library.html?view=data) uses aligned columns, a quiet header fill and space between rows. Keep sorting, row identity, units and selected state when stacking rows. A mixed checkbox describes visible rows. Sorting preserves selection. Filtering clears hidden selections. At zero results, disable bulk actions. Above stacked rows show the sort field and direction together.
- [Disclosures](https://artlesshand.github.io/design-system/library.html?view=structure) use a full-width summary and rotating chevron. Preserve native keyboard operation.
- [Mobile navigation](https://artlesshand.github.io/design-system/library.html?view=mobile) keeps a visible current destination and a way back. Keep unsaved edits until the user deliberately restores an older version. Menus close on Escape. Sheets expose explicit apply and cancel actions.
- [Documents](https://artlesshand.github.io/design-system/library.html?view=document) use white paper in print. [Homepage](https://artlesshand.github.io/design-system/library.html?view=home) and [case study](https://artlesshand.github.io/design-system/library.html?view=case) show alternative editorial hierarchies.

## Do's and Don'ts

- Use the host product’s real tasks. Test a long label, an empty result and a recoverable error before adding decoration.
- Verify keyboard order, contrast, both themes and reduced motion on the rendered result. Check print where applicable.
- Keep editing scoped to the requested surface. A design reference grants no permission to publish, submit forms or change another site.
- When unsure, compare the [reference implementation](https://artlesshand.github.io/design-system/) and [CSS variables](https://artlesshand.github.io/design-system/assets/tokens.css). The [machine-readable index](https://artlesshand.github.io/design-system/ai/manifest.json) lists the examples and skills.

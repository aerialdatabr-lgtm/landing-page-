---
name: Aerial Data BR
description: Construction monitoring by drone in Rio de Janeiro; the site as a night city quilted from real flight patches that unfolds toward morning.
colors:
  night: "#0C1A2E"
  navy: "#142742"
  dusk: "#1B3456"
  steel: "#2D5A8E"
  sky: "#7FA7D1"
  thread: "#E8EEF6"
  morning: "#F4F7FB"
  ink-muted: "#3E5675"
  line-light: "#CBD7E6"
  paper: "#FFFFFF"
  whatsapp: "#0E7A40"
  whatsapp-deep: "#0B6634"
typography:
  display:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "clamp(38px, 5.4vw, 72px)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "clamp(30px, 4.2vw, 50px)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 800
    letterSpacing: "0.14em"
rounded:
  none: "0px"
  thumb: "3px"
  lens: "4px"
  panel: "6px"
  form: "8px"
  field: "10px"
  pill: "999px"
spacing:
  gutter: "28px"
  gutter-mobile: "20px"
  container: "1200px"
  section: "112px"
  section-mobile: "80px"
  header: "76px"
components:
  button-whatsapp:
    backgroundColor: "{colors.whatsapp}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  button-whatsapp-hover:
    backgroundColor: "{colors.whatsapp-deep}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.thread}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  button-ink:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  button-ink-hover:
    backgroundColor: "{colors.steel}"
  patch-label:
    backgroundColor: "rgba(12,26,46,.82)"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "5px 10px"
  input-field:
    backgroundColor: "{colors.morning}"
    textColor: "{colors.navy}"
    rounded: "{rounded.field}"
    padding: "12px 14px"
  credentials-panel:
    backgroundColor: "rgba(244,247,251,.94)"
    textColor: "{colors.navy}"
    rounded: "{rounded.panel}"
    padding: "26px 22px"
  quote-form:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
    rounded: "{rounded.form}"
    padding: "34px 30px"
---

# Design System: Aerial Data BR

## Overview

**Creative North Star: "The Sleeping City Quilt"**

The city at night, sewn together from real aerial patches. Every flight is a square of cloth: a real photograph, square-cornered, tinted its own shade of night blue, joined to its neighbours along pale dashed seams. Scrolling down the page is the night wearing off: the ground moves from deep night navy through dusk and steel blue into a pale morning surface where the questions get answered and the form waits. The hero quilt sits folded in perspective and flattens as the hero scrolls away.

The system is one blue family read as a sky clock, plus a single green that belongs to WhatsApp alone. Type is plain and awake (Figtree, heavy headings, generous body) with one rounded voice (Nunito caps) reserved for the labels stitched onto patches and the terms of the deliverables ledger. Depth comes from the fold and from tonal steps of the night, not from floating cards. Density is calm: long sections, wide gutters, one held image at a time.

The world is built on real flight material only. Every patch, thumbnail and lens image is an actual 2026 Aerial Data photo; nothing is illustrated, stock, or generated.

**Key Characteristics:**
- Night-to-morning section ramp: night, navy, dusk, steel, morning.
- Dashed pale "thread" seams as the system's only divider on dark grounds.
- Real aerial photos as square-cornered patches with a multiply blue tint.
- Stitched cross "window lights" scattered across dark sections.
- Pill buttons; WhatsApp green is the only non-blue hue on the page.
- One flight held at a time: selecting dims the rest.

## Colors

A single blue family stepping from night to morning, with WhatsApp green as a reserved channel color.

### Primary
- **Steel Blue** (steel): the brand's working blue. Day-side ink accents (links, FAQ chevrons, select arrow, field focus border), the scrollbar thumb and accent color, the ink button's hover, and the late-night band of the section ramp.

### Secondary
- **Window Light** (sky): the night's highlight. The emphasized phrase in the hero headline, flight-date labels in the diary, focus outlines on dark grounds, text selection, and the star crosses.

### Tertiary
- **WhatsApp Green** (whatsapp, hover whatsapp-deep): channel color, used only on actions that open WhatsApp (header, hero, drawer, contact and floating buttons). It is never decoration, never a status color, never a second accent.

### Neutral
- **Deep Night** (night): page ground, footer, theme color, drawer, scrolled-header glass (at 92%), lens backing and patch-label chips.
- **Night Navy** (navy): the "how it works" section, hero gradient midpoint, and on the morning side the text ink and the ink button.
- **Dusk Blue** (dusk): hero gradient core, empty patch backing, and the middle steps of the section ramp.
- **Thread White** (thread): body text and seam color on dark grounds; seams run at 50% alpha, secondary text at 78-86%.
- **Morning Paper** (morning): the day-side ground (FAQ, contact) and field fills.
- **Muted Ink** (ink-muted): secondary text on morning and inside the credentials panel.
- **Hairline Blue** (line-light): solid 1px rules and field borders on the morning side.
- **Paper White** (paper): the quote form card and heading text on dark grounds.

### Named Rules
**The Sky Clock Rule.** Section grounds follow the night-to-morning order: night, navy, dusk, steel, morning. A new section takes the step that matches its place in the story; never jump back to night after morning (the footer is the one return, closing the day).

**The One Green Rule.** Green appears only on WhatsApp actions. If it isn't a link to wa.me, it is blue.

**The No Warm Light Rule.** Brand commitment: no red, no yellow, no gold. Window lights, highlights and status messages stay in the blue family (errors use navy ink and a solid border, success a steel dashed border).

## Typography

**Display Font:** Figtree (with system-ui)
**Label Font:** Nunito (with ui-rounded, system-ui)

**Character:** Figtree is the waking voice: heavy, tightly tracked headings over a plain, roomy body. Nunito's rounded caps are the stitched voice, small and widely spaced, sewn onto patches and ledger terms.

### Hierarchy
- **Display** (800, clamp(38px, 5.4vw, 72px), 1.1, -0.03em): the hero headline only, white on night with one sky-blue phrase.
- **Headline** (800, clamp(30px, 4.2vw, 50px), 1.1, -0.02em): section titles, balanced wrapping.
- **Title** (800, 21-22px, 1.1): step titles in the seam line, secondary-offer titles, form title.
- **Lead** (400, 19px, 1.6): the one support line under each headline, max 60ch.
- **Body** (400, 17px, 1.6; 16px under 560px): prose, max 70ch for FAQ and notes. Small print steps to 14-15px.
- **Label** (Nunito 800, 11-13px, 0.12-0.14em, uppercase): patch and thumbnail date chips, diary flight dates, ledger terms. Labels name data (a date, a deliverable); they never sit above a headline as a kicker.

### Named Rules
**The Stitched Label Rule.** Nunito appears only as uppercase labels attached to a thing: a patch, a flight, a ledger term. Headings and prose are always Figtree.

## Layout

A centered 1200px container with 28px gutters (20px under 560px). Sections are tall and calm: 112px vertical padding (80px on mobile); the fixed header is 76px and scroll anchors offset 84px. The hero is a full-viewport-height split, 5:7 copy to quilt, collapsing to one column at 980px.

Grids are cloth-like and joined: the hero quilt is a 6x6 grid of five patches with zero gap; the seam line is four steps in a row (two at 980px, one at 560px) linked by short dashed connectors; the diary is 8:4 lens and flight list; the deliverables ledger is two columns of term/definition rows (150px term column) divided by seams; credentials are a four-cell joined panel (2x2 at 980px, stacked at 560px). Joined cells with shared rules are preferred over gapped card grids.

Breakpoints: 980px (navigation to drawer, all splits to one column), 560px (body 16px, full-width CTAs, single-column everything).

## Elevation & Depth

Depth is mostly tonal and folded, not lifted. The night itself has depth through the radial hero gradient and the step-down of section grounds; the quilt has depth through 3D perspective folds (rotateX/rotateY per patch, with a per-patch facet gradient that catches light while folded). Shadows are few, soft, and always dark-tinted; they mark things that genuinely float: the WhatsApp actions, the scrolled header, the one lifted hero patch, and the form card on morning.

### Shadow Vocabulary
- **Action lift** (`box-shadow: 0 10px 24px -10px rgba(0,0,0,.55)`): WhatsApp buttons on dark grounds.
- **Float** (`box-shadow: 0 12px 24px -8px rgba(0,0,0,.5)`): the floating WhatsApp disc.
- **Header glass** (`box-shadow: 0 8px 24px -16px rgba(0,0,0,.6)` with `backdrop-filter: saturate(1.2) blur(8px)`): header once scrolled.
- **Lifted patch** (`box-shadow: 0 48px 60px -18px rgba(0,0,0,.7)`, scaled by fold amount): the single raised patch in the folded quilt; it fades as the quilt unfolds.
- **Morning card** (`box-shadow: 0 18px 40px -28px rgba(20,39,66,.45)`): the quote form on the morning surface.

### Named Rules
**The Fold Not Float Rule.** On dark grounds, content gains depth by folding, tinting, or stepping to a deeper night, not by card shadows. Shadows are reserved for actions and the one raised patch.

## Shapes

Two shape families meet. Photographs are cloth: square-cornered (0px) patches with a dashed thread outline inset 1px, slightly rotated (about -1.2deg / +1deg) when they appear as small step patches. Interactive things are rounded: pill buttons and label chips (999px), fields and messages (10px), the form card (8px), the credentials panel (6px), the lens frame (4px), diary thumbnails (3px).

The seam is the signature line: `1.5px dashed rgba(232,238,246,.5)` outlines patches, frames the lens, rules the flight list and ledger, borders the ghost button and menu button, and underlines active nav links. On the morning side, rules become solid 1px hairlines in line-light.

## Components

### Buttons
Rounded, confident, and few: one action color per meaning.
- **Shape:** full pill (999px), min height 52px (44px in the header, 60px for the contact CTA), 0 26px padding, Figtree 700 16px, icon gap 10px.
- **WhatsApp (primary):** whatsapp green, white text, WhatsApp glyph inline at 18-22px, action-lift shadow. Hover deepens to whatsapp-deep and rises 2px.
- **Ghost (secondary, dark grounds):** transparent with the dashed thread seam as its border, thread text. Hover adds an 8% thread wash.
- **Ink (form submit, morning):** navy fill, white text; hover shifts to steel. Disabled at 60% opacity with a progress cursor.
- **Motion:** transform and color at 0.25s on the house ease (cubic-bezier(.16,1,.3,1)).

### Patch Labels (chips)
- **Style:** night at 82% alpha, white Nunito caps 11.5px, pill radius, 5px 10px padding; on hero patches a 1px dashed thread outline offset 2px stitches the chip on.
- **Use:** dates and short place-types on photos only ("27 jun · terreno").

### Quilt (signature)
Five real flight photos in a 6x6 zero-gap grid, each with its own multiply tint from the blue family and a dashed seam outline. Folded in perspective at rest (up to 30deg X, -9deg Z), with one patch raised on Z and shadowed; a scroll-driven `--unfold` variable flattens it as the hero leaves. Decorative (aria-hidden).

### Flight Diary
A lens (16:10 frame, dashed seam border, 4px radius, gradient caption with title and view type) beside a list of flights. Each flight row is a 64x48 thumbnail with a dashed hairline border, a sky-blue Nunito date and a white 600 title, divided by seams. Selecting a flight swaps the lens; the selected row is full opacity on a 7% thread wash while the others dim to 72%.

### Seam Line (steps)
Four 4:3 photo patches, alternately tilted, each with a title and short body, linked by 30px dashed connectors. A comparison step splits its patch into two dates side by side with a seam between.

### Deliverables Ledger
Definition rows divided by seams: Nunito caps term (13px, 0.12em) on the left, Figtree definition on the right with a brighter one-line use case beneath.

### Credentials Panel
A joined four-cell panel of morning paper at 94% on the steel ground, 6px radius, navy ink, 1px rules between cells. Each cell leads with the registration number in bold tabular figures, then a muted line and, where public, a steel link to the official lookup.

### Inputs / Fields
- **Style:** morning fill, 1.5px line-light border, 10px radius, 12px 14px padding, Figtree 16px navy text, 600 14.5px labels above.
- **Focus:** border shifts to steel with a 3px steel ring at 20%.
- **Messages:** success on pale blue with a steel dashed border; error on pale grey-blue with a solid navy border. No red.

### Navigation
Fixed header, transparent over the hero, turning to night glass once scrolled. Logo left (white PNG), five Figtree 600 15px links, WhatsApp pill right. Hover and current link go white with a dashed thread underline. Under 980px the links and pill collapse into a 44px seam-bordered menu button that opens a night drawer with seam-divided 18px links and a full-width WhatsApp button.

### FAQ
Native disclosure rows on morning, divided by line-light hairlines; Figtree 700 19px questions with a steel chevron that rotates on open.

### Rotating Patches
The hero quilt patches and the façade photo cross-fade between 3–4 real images (`.rot`): opacity 1.4s ease, one step every 5.2s, staggered 1.3s per patch, paused while the tab is hidden. Each image may carry a `data-tag`; the chip shows it and fades out for untagged images. With reduced motion the first image stays.

### Map Clips ("Do voo ao mapa")
Three muted, looping videos (ortomosaico→3D, modelo 3D com anotações, elevação), each framed as a patch with the 2px dashed seam and a slight tilt. They play only while on screen; with reduced motion they show the poster with native controls. Each clip shows its key content (annotations, color elevation) within the first 4 seconds. Screen recordings are cropped so no app chrome, project names or addresses appear.

### Credential Emblems
Four 36px round navy emblems in one row: official ANAC and Allseg marks recolored to single-color navy #142742 (shape unchanged), plus two drawn emblems (isometric airplane, isometric building with windows) cut out of a navy disc. Neutral wording only ("Cadastro na ANAC", "Seguro RETA · Allseg"); never "parceiro" or "certificado por".

### Seams (final)
Photo patches use a 2px dashed seam at 75% thread white (`outline: 2px dashed rgba(232,238,246,.75)`). Dashed lines are reserved for seams between patches and records; forms, FAQ, contact list and the credentials panel use 1px solid hairlines.

## Do's and Don'ts

### Do:
- **Do** use real Aerial Data flight photos for every patch, thumbnail and lens; tint them with a multiply wash from the blue family.
- **Do** divide dark surfaces with the dashed thread seam (1.5px dashed, thread at 50%) and morning surfaces with solid 1px line-light hairlines.
- **Do** step section grounds night, navy, dusk, steel, morning in story order.
- **Do** keep WhatsApp green (whatsapp, hover whatsapp-deep) on WhatsApp actions only, and keep every WhatsApp action a pill with the glyph.
- **Do** hold one flight at a time: a selection opens it and dims the rest.
- **Do** keep reduced motion still: the quilt holds a fixed partial fold (unfold .25) with no scroll-driven change, and transitions are removed.

### Don't:
- **Don't** use red, yellow, gold or any warm hue, including for stars, warnings or errors.
- **Don't** use stock, illustrated or generated imagery as evidence of work.
- **Don't** round photo patches or put them in shadowed floating cards; patches are square cloth joined at seams.
- **Don't** use Nunito for headings or prose, or put a small caps label above a headline as a kicker.
- **Don't** introduce a second accent color alongside steel and sky.

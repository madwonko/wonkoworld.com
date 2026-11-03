---
name: The Survey Atlas of Wonkoworld
description: A printed national-survey plate in teal, ochre, and ink, where one person's whole output is mapped as territory.
colors:
  land: "#db9c1f"
  land-low: "#e4ac35"
  land-lower: "#ecbc55"
  land-text: "#3f2f08"
  sea: "#0f5c56"
  sea-deep: "#0b3d39"
  sea-line: "#2c7f76"
  survey-red: "#8f1d0a"
  ink: "#10201f"
  pale: "#f6e8ae"
typography:
  display:
    fontFamily: "Besley, Rockwell, serif"
    fontSize: "3.55cqw"
    fontWeight: 900
    lineHeight: 1.04
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Besley, Rockwell, serif"
    fontSize: "clamp(1.75rem, min(3.3vw, 5.3svh), 3rem)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Besley, Rockwell, serif"
    fontSize: "clamp(1.75rem, min(2.8vw, 4.5svh), 2.625rem)"
    fontWeight: 500
    lineHeight: 1.14
  title:
    fontFamily: "Besley, Rockwell, serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.15
  note-title:
    fontFamily: "Besley, Rockwell, serif"
    fontSize: "1.85cqw"
    fontWeight: 900
    lineHeight: 1.12
  body:
    fontFamily: "Alegreya Sans, Gill Sans, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'lnum', 'tnum'"
  body-large:
    fontFamily: "Alegreya Sans, Gill Sans, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 400
    lineHeight: 1.5
  entry-name:
    fontFamily: "Alegreya Sans, Gill Sans, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 700
    lineHeight: 1.25
  label-ref:
    fontFamily: "Alegreya Sans, Gill Sans, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.4
    fontFeature: "'lnum', 'tnum'"
  label-status:
    fontFamily: "Alegreya Sans SC, Alegreya Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    letterSpacing: "0.04em"
  map-region:
    fontFamily: "Alegreya Sans SC, Alegreya Sans, sans-serif"
    fontSize: "27px"
    fontWeight: 500
    letterSpacing: "0.22em"
  map-water:
    fontFamily: "Besley, Rockwell, serif"
    fontSize: "25px"
    fontWeight: 500
    letterSpacing: "0.05em"
  map-place:
    fontFamily: "Alegreya Sans, Gill Sans, sans-serif"
    fontSize: "26px"
    fontWeight: 700
  map-kind:
    fontFamily: "Alegreya Sans, Gill Sans, sans-serif"
    fontSize: "18.72px"
    fontWeight: 400
rounded:
  ref: "2px"
  hit-box: "3px"
spacing:
  container: "76rem"
  section-inline: "clamp(1rem, 5vw, 5rem)"
  section-block: "clamp(3.5rem, 8vw, 7rem)"
  gazetteer-block: "clamp(3rem, 7vw, 6.5rem)"
  region-gap: "clamp(2.5rem, 5vw, 4.25rem)"
  entry-block: "0.8rem"
  entry-gap: "1rem"
  plate-margin: "16px"
  plate-grid: "200px"
components:
  ref-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label-ref}"
    rounded: "{rounded.ref}"
    padding: "0.05rem 0.35rem"
  ref-button-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.land}"
  surveyors-note:
    backgroundColor: "{colors.sea-deep}"
    textColor: "{colors.pale}"
    padding: "1.1cqw 1.3cqw 1.25cqw"
    width: "26.5%"
  legend:
    backgroundColor: "{colors.land}"
    textColor: "{colors.ink}"
  status-mark:
    textColor: "{colors.ink}"
    typography: "{typography.label-status}"
    size: "1.05em"
  gazetteer-entry:
    backgroundColor: "{colors.land}"
    textColor: "{colors.ink}"
    padding: "0.8rem 0"
  place-label:
    textColor: "{colors.ink}"
    typography: "{typography.map-place}"
  place-label-on-water:
    textColor: "{colors.pale}"
    typography: "{typography.map-place}"
  skip-link:
    backgroundColor: "{colors.land}"
    textColor: "{colors.ink}"
    padding: "0.5rem 1rem"
---

# Design System: The Survey Atlas of Wonkoworld

## Overview

**Creative North Star: "The National Survey Plate"**

This is a government map sheet, freshly printed: flat inks on clean stock, drawn to convention by someone who takes the job seriously and the subject not at all. The authority comes from the apparatus (neatline, grid references, legend, scale bar, compass) and the comedy comes from what that apparatus is measuring. It is not aged fantasy cartography; nothing is stained, burned, or pretending to be old.

Every visual decision borrows a map's logic before a web page's. Type changes with the kind of feature it names. Symbols carry meaning and are explained in a legend. A region's terrain states its discipline: radio masts, peaks, trees, telegraph wires. The density is that of a real sheet, rich but ordered, and it stays legible because lettering always wins over terrain.

Below the plate the same inks become reading surfaces. The ochre of the land turns into a full-bleed index page, the teal of the sea into a page for prose, and the grid reference ties each index row back to its square on the map.

**Key Characteristics:**
- Flat printed inks, with depth drawn in line rather than cast in shadow.
- Cartographic type roles: slab for titles, italic slab for water, spaced caps for regions, humanist sans for places.
- A symbol system of ring, cross, and triangle that means the same thing on the map, in the note, and in the index.
- One red, reserved for whatever is active.
- Square corners, ruled frames, and hand-surveyed coastlines generated from a fixed seed.

## Colors

Three printing families (ochre land, teal sea, near-black ink) on pale stock, with one red overprint for the active state.

### Primary
- **Survey Ochre** (#db9c1f): The land, the legend ground, and the whole gazetteer page. Also the display title colour on teal grounds.

### Secondary
- **Chart Teal** (#0f5c56): The sea, the prose page, rivers, and the fill of tree symbols.
- **Deep Sounding** (#0b3d39): The page ground behind the plate, the surveyor's note, and the colophon.
- **Waterline Teal** (#2c7f76): The concentric lines that echo each coast. Line work only, never text.

### Tertiary
- **Survey Red** (#8f1d0a): The active route, the active place's marker, and selected text. It marks state and nothing else.

### Neutral
- **Plate Ink** (#10201f): Coastlines, terrain, markers, and all text on ochre.
- **Pale Stock** (#f6e8ae): Running text on teal, neatline and note frames, the casing under the route, and the compass. At reduced opacity it draws the sea graticule and the soundings.
- **Lowland Ochre** (#e4ac35): The first elevation band inside the coast.
- **Shore Ochre** (#ecbc55): The outermost elevation band, against the coast.
- **Contour Umber** (#3f2f08): Region lettering, roads, and contour lines on land. Softer than ink, so it recedes behind place names.

### Named Rules

**The One Red Rule.** Survey red appears only on what is active: the route in focus, its marker, and selected text. It is never a heading, a link colour, or decoration, so a red line on the plate always means "you are here now".

**The Printed Inks Rule.** Every surface is a flat ink from this palette. Lighter effects come from an existing ink at reduced opacity (graticule 18 to 20%, gazetteer hairlines 45%), not from new hues.

**The Ochre Is Large Rule.** Ochre on chart teal reaches only 3.27:1, so it stays at heading size or at bold 1.3125rem and above. Running text on teal is pale stock (6.36:1); text on ochre is ink (7.04:1).

## Typography

**Display Font:** Besley (with Rockwell, serif)
**Body Font:** Alegreya Sans (with Gill Sans, sans-serif)
**Label/Mono Font:** Alegreya Sans SC (with Alegreya Sans, sans-serif)

**Character:** A heavy Clarendon gives the sheet its official, slightly self-important voice, and Alegreya Sans has the calligraphic humanist warmth of map lettering while staying readable at small sizes. Numerals are lining and tabular throughout, because grid references and soundings are data.

### Hierarchy
- **Display** (900, 3.55cqw scaling with the plate; min(11.6cqw, 4rem) on the tall plate, 1.04): The sheet title only, in ochre.
- **Headline** (900, clamp(1.75rem, min(3.3vw, 5.3svh), 3rem); 2.25rem on the tall plate, 1): Section titles below the plate.
- **Lead** (500 italic, clamp(1.75rem, min(2.8vw, 4.5svh), 2.625rem), 1.14): A single spoken line opening a prose section, capped at 18ch.
- **Title** (500 italic, 1.5rem, 1.15): Region names heading a gazetteer group.
- **Note Title** (900, 1.85cqw; 1.25rem on the tall plate, 1.12): The selected place's name in the surveyor's note.
- **Body** (400, 1.1875rem, 1.5): Default text. Gazetteer summaries tighten to 1.35 and stop at 65ch. On-plate HTML text scales with the plate down to 0.8125rem.
- **Body Large** (400, 1.3125rem, 1.5): Prose sections, capped at 62ch.
- **Entry Name** (700, 1.3125rem, 1.25): Place names in the gazetteer.
- **Status Label** (500 small caps, 1rem, 0.04em): The status word on each gazetteer row, always beside its marker.
- **Reference Label** (700, 0.9375rem, 1.4): Grid references.

Map lettering is sized in map units and scales with the plate: region names 25 to 27, water names 21 to 28, place names 26 wide and 29 tall, kind labels at 0.72 of the place name.

### Named Rules

**The Map Lettering Rule.** The type says what kind of feature it names. Water is Besley italic. Regions are widely spaced small caps (0.22em; small isles on the water use pale ink at 0.14em and smaller sizes, 15.5 wide and 19 tall, because they have less room) set on a curve. Places are bold Alegreya Sans. Places still under survey drop to regular italic, in the gazetteer as well as on the map.

**The Two Besleys Rule.** Besley 900 is for titles the sheet declares. Besley 500 italic is for names and lines spoken in a gentler voice. No other weights of Besley are in the system.

**The Halo Rule.** Lettering on the map carries a knock-out stroke in its ground colour (4 to 5 map units, painted behind the fill), so names stay readable over terrain and roads the way a cartographer's masked lettering does.

## Layout

The plate is one composition, not a stack of blocks. It has two authored forms, each with its own coordinates: a wide sheet (1600 by 1000 map units) and a tall sheet (800 by 1872). Both use 200-unit grid squares, lettered A onward across the top and numbered down the side. The wide plate fills the viewport up to a width of 160svh and shows the deep sounding ground on either side beyond that. HTML overlays on it (title block, note) are placed in percentages and sized in container units, so they scale with the sheet.

At 960px and below, at 600px of height and below, or in any portrait viewport, the tall sheet takes over. The title block moves above the map as ordinary flow, and the note becomes a full-width bar pinned to the bottom edge while the map scrolls under it.

Below the plate, each section is a full-bleed ink: ochre gazetteer, teal notes, deep sounding colophon. Content sits in a 76rem column with fluid gutters of clamp(1rem, 5vw, 5rem). Gazetteer regions are ruled groups in a 3fr and 9fr split, stacking below 1080px. Rows run reference, name, summary, status, and fold to a two-column form on the tall layout. Rhythm comes from generous gaps between regions and tight rows within them.

### Named Rules

**The Clear Lettering Rule.** Terrain stays out of every label box, and routes are chosen so they cross no label. If a new place makes either impossible, move the place, not the rule.

## Elevation & Depth

The system is flat, and depth is drawn rather than cast. On the map, water falls away through four concentric waterlines around each coast, and land rises through two elevation bands edged in contour line. Off the map, hierarchy comes from changing the ground ink and from ruled frames. Nothing floats.

### Shadow Vocabulary
- **Focus halo** (`box-shadow: 0 0 0 3px #10201f`): The dark inner edge of the global focus ring, under a 3px pale outline offset by 3px, so focus reads on both ochre and teal. It is a ring with no blur or offset, and the only box-shadow in the system.

### Named Rules

**The Flat Print Rule.** No drop shadows, no gradients, no textures. A printing press lays down flat ink, and so does this.

## Shapes

Corners are square: note, legend, and full-bleed sections have no radius. The two exceptions are small and functional, the grid reference (2px) and the invisible hit box around a map place (3px, seen only when focused).

Organic form comes from the land alone, with coastlines roughened by midpoint displacement from hand-placed control points. Everything man-made is a rule or a symbol. The line vocabulary is itself semantic: a graduated neatline alternating ink and pale every half grid square, a dash-dot boundary between regions (9 4 2 4), solid thin roads, a dashed route over a pale casing (11 8), and a heavy 3px rule opening each gazetteer region over 1px hairlines between rows.

## Components

### Grid Reference
A small stamped index tag that points back at the map.
- **Shape:** Lightly eased corners (2px), 1px ink outline, transparent ground.
- **Behaviour:** Pressing it selects that place on the plate and brings it into view. Its text changes with the plate form, because the two sheets have different grids.
- **Hover / Focus:** Fills with ink and turns ochre (120ms ease-out); global focus ring on keyboard focus.

### Status Mark
The system's core symbol set, inline SVG sized to the text (1.05em).
- **Settled:** A ring with a solid core. Live and linked.
- **In development:** An open ring. A real page you can visit, not yet open for business.
- **Under survey:** A round-capped cross, no fill. No site yet.
- **Workshop:** An outlined triangle. Built, with no public road.
- **Pairing:** In the note and the gazetteer, always beside its word. On the map, explained by the legend.

### Surveyor's Note
The plate's live readout: a deep sounding panel inside a double pale frame (1px border, 1px outline offset 3px). It holds the selected place's name in ochre, its summary, and its status mark, and it updates whenever a place is selected. It stays anchored to the plate's lower left on the wide sheet and pins to the viewport bottom on the tall one.

### Map Place
Marker, bold name, and on the wide sheet a kind label beneath. Live places are links; all others are plain marks.
- **Hover:** The name underlines (2px, offset 4px) and the place becomes active.
- **Focus:** The hit box shows an ink outline with a 35% pale wash; over water, a pale outline with no fill.
- **Active:** The marker turns survey red and the route draws.

### Survey Route
The signature interaction. A dashed survey-red line over a wider pale casing runs from the survey base to the selected place, revealed along its length over 750ms with a strong ease-out (cubic-bezier(0.16, 1, 0.3, 1)). With reduced motion it appears at once. Exactly one route is active at a time, and the first place starts selected so the plate is never without one.

### Legend
An ochre panel with a 1.6-unit ink border that defines every status symbol in one bold term and one dry phrase, and carries the banded scale bar. Any new symbol gets a line here.

### Gazetteer Entry
The same places as a readable index, grouped under a region heading with that region's terrain symbol. Rows separate with hairlines of ink at 45%, with no cards and no fills. Live names are underlined links; others are plain text.

### Plate Furniture
Compass (pale and ink quartered star in a thin ring, heavy Besley N), grid labels, soundings, and imprint line. These make the sheet credible, and stay quiet: soundings sit at 62% opacity and are hidden from assistive technology.

### Named Rules

**The Honest Stake Rule.** Only places with a real page link and get a road from the survey base: settled places and those in development. An unfinished place never looks reachable.

**The Same Symbol Rule.** Status is carried by silhouette and word, never by colour alone, and a symbol means the same thing wherever it appears.

## Do's and Don'ts

### Do:
- **Do** let terrain name the discipline: masts for signal, peaks for bands, trees for the Fretwood, telegraph wires for the Wired Marches.
- **Do** add a place by giving it coordinates on both the wide and tall sheets, then check its label in both.
- **Do** use the ring, open ring, cross, and triangle for status everywhere, paired with the words Settled, In development, Under survey, and Workshop outside the map.
- **Do** keep running text on teal in pale stock (#f6e8ae) and all text on ochre in ink (#10201f) or contour umber (#3f2f08).
- **Do** give any new map feature a line convention or a symbol, and explain symbols in the legend.
- **Do** gate motion behind reduced-motion preferences; the route still appears, just without the draw.

### Don't:
- **Don't** age the map: no parchment, stains, burned edges, or paper grain. This is a clean modern printing.
- **Don't** bring back the terminal look of the earlier site.
- **Don't** present places as a grid of equal cards; they are mapped on the plate and listed in the index.
- **Don't** use survey red (#8f1d0a) for anything static, including links, headings, and regular markers.
- **Don't** add drop shadows or gradients; draw depth with line and ink changes.
- **Don't** link a place or draw it a road until it is live.
- **Don't** set small or running text in ochre on teal; it only reaches 3.27:1.

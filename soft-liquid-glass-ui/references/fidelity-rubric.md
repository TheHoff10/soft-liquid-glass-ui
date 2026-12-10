# Fidelity rubric

This file is the visual spec: what each composition contains, the measured luminance and colour profiles that make the glass read as glass, and a checklist to score a build. Structure and material are the spec; all names, labels and numbers in your build must be your own.

Scale note: profiles are luminance (0-255) or hex, read across an edge from outside to inside. Sizes are CSS px at a ~1280-1440px wide window.

---

## Gray dashboard (`mono`)

**Composition, left to right:** gray studio sweep > rail tray (outside the window, ~12px gap) > window bezel > sidebar pane > main pane (optionally cropped on the right, with depth-of-field blur on the far side).

**Rail tray:** glass ring ~9px around a dark rounded-rect rail (#242426, ~60px wide, radius ~20px). Top: a logo mark, hairline divider, then 6 icons; active icon sits in a lighter rounded square with a top sheen. The lower part of the tray is empty glass. Bottom: a separate dark circle with a gear.

**Sidebar pane:** gem traffic lights (glossy, desaturated pink / amber / mint) top-left, sidebar-toggle icon top-right. Avatar with a dark bezel ring, name + secondary line. Small muted section labels. Rows ~46px tall, rounded rect ~12px. Selected row raised: lighter, slightly greenish-gray sheen, bright top rim, drop shadow below. Count badges are small light circles. Hairline divider between groups. Bottom: a section label + plus, a compact search pill, then a tree inside a slightly recessed card with indentation guides; one tree row also raised.

**Main pane:** title ~40px regular, subtitle ~17px muted. Glass KPI card (a hair darker than the pane, bright top and left rim): small label, very large regular-weight number in dark gray #3A3A3A, delta chip with mint text on a translucent chip. Below: a dashed-outline rounded-rect link action with an arrow. Then a section heading, underline tabs, search pill, empty-state glass card.

**Measured profiles (luminance 0-255 unless hex):**
| Where | Profile | Meaning |
| --- | --- | --- |
| Backdrop | top #A7A7A7, left-mid #878787, bottom-left #7E7E7E | top-lit sweep |
| Across the rail | backdrop 130 fading to 108 at the tray (cast shadow) > tray rim 144 > tray glass 139-130 > rail 36 > bright rim 163-182 > dark gap 122 > window 168 | tray ring + shadow + window rim |
| Window top edge | backdrop 167 > rim 174 (1-2px) > window 168 | glass barely differs from backdrop; rim defines it |
| Selected row (vertical) | pane 168 > top rim 210 > body 191-202 > bottom rim 207 > shadow 176 fading to 166 over ~20px | raised row with drop shadow |
| Selected row (horizontal) | 188 on the left rising to 199 on the right | left-to-right sheen |
| Glass panes | window, sidebar, main, tree panel all #A8A8A8 | panes ~= backdrop |
| KPI card | #9C9F9F | slightly darker than pane |
| Rail | #242426 | |
| Selected row | #C3C9C7 | |

## Control sheet (`frost`)

**Composition:** light gray studio (#D3D3D3 to #DBDBDB), a vertical stack of thick lens controls at a generous scale.
1. Two stadium buttons side by side: primary (blue lens glass, ink text) and secondary (clear raised glass, ink text). ~48px tall.
2. Full-width recessed search pill with a thin magnifier icon.
3. Two-option segmented control: the selected half is soft blue glass, the other half lighter clear glass. Next to it a toggle with a blue sphere thumb and a small caption.
4. Three-option text segmented control with thin separators (selected one blue). Next to it a toggle with a white sphere thumb.
5. A glass card (radius ~22px, not a pill) with a semibold title and muted body.
Every control shows a visible double contour (outer rim + inner contour a few px in), a bright bottom inner edge, and a soft shadow on the backdrop.

**Measured profiles:**
| Where | Profile |
| --- | --- |
| Primary (vertical) | top rim #BCCDE0 > body #7E97B6 > lighter mid band #A3B4CA > body #7B97BC > lower rim #9FB0CA > dark bottom edge #8591A6 > shadow |
| Secondary (vertical) | rim #E0DEDF > body #CECCCD (DARKER than backdrop #D9D9D9) > bottom inner highlight #E1DFE0 > shadow #BEBAB9 |
| Search (vertical) | outer rim #E4E4E4 > inner top shadow #B3B3B3 fading to #D1D1D1 over ~15px > body #D2D2D2 > bottom inner edge #FBFBFB > shadow #C1C1C1 |
| Toggle thumb | core #7498D2, darker lower edge #243F6F |
| Segmented | selected half #B5C1D1; other half #DDDDDD |

Toggle convention: on = thumb right.

## Floating toolbar (`frost` + `.lg-studio--cool`)

**Composition:** one horizontal stadium toolbar centred on a cool blue-gray sweep (#CBD5E1 top to #A2AEBE bottom). Inside: three circular lens icon buttons (thin #4A5466 strokes) and a primary pill that is lighter, more opaque and raised (#D2DCE5, white top highlight, clear shadow). The toolbar itself is nearly invisible: fill ~= backdrop, defined by a light top rim and a shadow; its left end may soften (depth of field).

**Measured:** toolbar #B1BDCB with top rim #B9C2D1; circle buttons #AEBAC8; primary fill #D2DCE5, top highlight #DBE2EC, bottom highlight #D9E3EC, shadow #B1BBC5 below; ink #3E4456.

## App console (`lumen`)

**Composition:** a landscape app window (~1280px) floating on a light studio sweep with soft top light. Marketing shots present it like a product (slow ease-in, slight orbit, punch in on a detail). The window has small traffic lights in a top strip and a ~10px glass bezel.

**Inside the window, left to right:**
1. Rail tray column (full height, inside the window): dark rounded-rect capsule with ~7 icons (active = lighter rounded square), empty lighter glass below, dark settings circle at the bottom.
2. Sidebar pane (lighter glass card): black rounded-square workspace mark + name + secondary line + switcher chevrons; compact search pill with a shortcut hint; nav rows (first raised and selected, some with counts); a section of status rows with coloured dots and counts; a section with a folder tree; user identity at the bottom.
3. Main pane (near-opaque #F5F6F8): tiny uppercase breadcrumb; title + dateline; on the right, range chips (selected one raised), a round icon button and one black primary pill.
   - Hero card (white): card title + legend dots; tools on the right (chart-type mini segmented control, a select). Left column: thin 300-weight KPI, lime delta chip + comparison note, key/value stats in mono numerals. Right: tall stippled column chart lit up to a "now" line with a dark tag and lime dot, faint forecast dots after it, a 00-24 axis. Under the chart: an incident strip (dark icon tile, bold sentence + muted sentence, black primary pill, glass secondary pill).
   - Bottom row, two white cards: a list card (underline tabs, rows with icon tile, name/meta, gray mini-bars, status chip in lime or dark) and a queue card (lime count badge, a select, approval cards with a black primary pill + glass secondary pill with a key hint; the active card has a lime ring + glow).

**Motion:** the KPI counts up over ~1.5 s; the chart can morph between dot, line and bar views; the active queue card carries the lime ring.

**Measured:** backdrop #E2E3E7, window #EEEFF1, main pane / raised cards #F5F6F8 to white, lime #C7DD45 (bright #D1F055), ink #262A2D.

---

## Checklist (score 1 per yes)

### All variants
- [ ] Seamless top-lit studio sweep behind everything (no photo, no flat fill)
- [ ] Glass surfaces show top rim + inner bottom caustic + soft shadow
- [ ] Controls and cards show the inner double contour (`frost` only; N/A for `lumen` and `mono`)
- [ ] Layer stack present: studio > window bezel > panes > cards > controls
- [ ] Gem traffic lights
- [ ] Rail = dark rounded rect inside a glass tray; active = rounded square; settings circle at the bottom
- [ ] Sidebar rows are rounded rects; selected row raised with a shadow; counts are circles
- [ ] Button variants match roles (black / raised / tint / glass / dashed)
- [ ] Stippled chart (N/A if the screen has no chart)
- [ ] Fonts per variant (Geist + mono numerals, or Figtree)
- [ ] `palette_check.py` exits 0 for the variant
- [ ] All names, data and copy are original and correctly spelled

### Variant extras (score only the elements the screen actually has; the rest are N/A)
- `lumen`: rail tray inside the window; white content cards on a near-opaque main pane; thin 300-weight KPI with side stats; lime only on chips, badges, status dots, now-dot and selection ring; if there is an alert, it uses the incident-strip pattern; if there is a queue, cards use black primary + glass secondary with a key hint.
- `mono`: panes within ~2 luminance steps of the backdrop; rail tray outside the window; KPI on a glass card, regular weight, #3A3A3A; mint delta text; dashed link action.
- `frost`: primary is blue lens with a lighter mid band; secondary darker than the backdrop with a bright bottom edge; recessed search; sphere thumbs.
- `frost` + cool: toolbar almost invisible; circle buttons without heavy rings; primary is light and raised.

Report the score as `x / applicable + variant extras y / applicable`, listing N/A items. Anything below full marks gets a line explaining why. A brief never loses points for leaving out an element it did not ask for.

## Known limits of CSS replication
- Real refraction (the background bending at the rim) is not reproducible with frost; the optional Chromium-only `backdrop-filter: url()` recipe is in `stack-notes.md`. On a plain studio sweep the difference is small.
- Depth of field and camera moves are photographic. Use `.lg-dof-far` on far elements and `ProductShot` for tilt; real camera moves need a video tool.
- Fonts are stand-ins: Geist for an SF-like neo-grotesk (`lumen`), Figtree for a geometric grotesk (`mono`, `frost`).

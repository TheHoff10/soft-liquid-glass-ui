---
name: soft-liquid-glass-ui
description: Build SaaS interfaces in a "soft liquid glass" style as exactly as CSS allows - studio-lit gray sweep, thick lens-glass panes with bright rims and inner caustics, dark rail inside a glass tray, raised rounded-rect sidebar rows, gem traffic lights, sphere toggles, stippled dot charts, lime or powder-blue accents. Ships measured tokens for three variants ("lumen" light app, "mono" gray glass, "frost" lens controls), React/Tailwind v4 components, five example pages, a fidelity rubric and a palette checker. Optional look & feel layer turns plain-language descriptions (calm, snappy, satisfying, premium, playful) into motion presets and glass-styled effects, with vetted picks from ObsidianUI, Magic UI, Motion Primitives and React Bits. Use when asked for liquid glass, soft glass, glassmorphism dashboards, or to restyle an app in this look.
license: MIT
compatibility: "Needs a React 18/19 + Tailwind v4 project and Node 18+. Verification scripts need Python 3 with Pillow (palette_check.py) and optionally Playwright (audit.mjs)."
metadata:
  version: "1.0.0"
  repository: "https://github.com/TheHoff10/soft-liquid-glass-ui"
  live-reference: "https://thehoff10.github.io/soft-liquid-glass-ui/"
  mode: "replication"
  stack: "React 19, Tailwind v4 (Next.js App Router or Vite), lucide-react, class-variance-authority"
  style-credit: "Inspired by an AI-generated concept shared by @x6sense on X (see references/sources-and-licensing.md)"
---

# Soft liquid glass UI

**Objective: the output must match this style exactly.** The style is specified in measured numbers (`references/tokens.md`) and in words (`references/fidelity-rubric.md`). When the spec and a generic "best practice" disagree, the spec wins. Copy the design language only: never reuse names, people, emails, numbers, dates or copy from the concept that inspired the style. Every label and data point you write is your own.

Read `references/fidelity-rubric.md` before building.

**Live reference** (open it when you can browse; both pages are built from this skill's own components):
- Look & feel showcase, all five feels, light/dark: https://thehoff10.github.io/soft-liquid-glass-ui/
- App mock (`lumen` variant, light/dark, three views): https://thehoff10.github.io/soft-liquid-glass-ui/orbit/
- Source and latest version: https://github.com/TheHoff10/soft-liquid-glass-ui

## 1. Pick the variant (one per screen)

| Variant | Composition | Set | Signature |
| --- | --- | --- | --- |
| `lumen` (default) | app console | `data-variant="lumen"` | light #E2E3E7 studio, glass window bezel, rail tray INSIDE the window, white plates for content, black pills, lime chips/ring, Geist + mono numerals, thin 300-weight KPI |
| `mono` | gray dashboard | `data-variant="mono"` | mid-gray #A7A7A7 to #7E7E7E studio, every pane is gray glass almost the same tone as the backdrop, rail tray OUTSIDE the window, regular-weight KPI on a glass card, mint delta, dashed link-action |
| `frost` | control sheet | `data-variant="frost"` | light #D3D3D3 studio, thick clear lens controls, blue lens primary button, sphere toggles |
| `frost` + cool | floating toolbar | `data-variant="frost"` + `.lg-studio--cool` | blue-gray #CBD5E1 to #A2AEBE sweep, near-invisible stadium toolbar, circular lens icon buttons, LIGHT raised primary pill |

If the brief does not say which, use `lumen` for app screens and say so. Do not mix variants on one screen.

## 2. Replication rules

1. **Glass is defined by rims, not by fill.** Fill is close to the backdrop tone (in `mono` the panes and backdrop both sit at #A8A8A8). What makes it glass: 1px bright top rim, dimmer side rims, a bright inner bottom edge (caustic), a second contour ~3px inside (`.lg-thick`) on controls and cards, and a soft drop shadow. Use the material classes; never a flat `bg-white/40 backdrop-blur` card.
2. **Stack the layers.** Studio sweep > window (with ~10px bezel) > panes (sidebar pane, main pane) > cards > controls. Each layer has its own rim. Do not flatten panes into the window.
3. **The rail is a dark rounded rect (radius ~20px) inside a glass tray (~9px ring).** Active item = lighter rounded square with a top sheen, not a circle. Settings is a separate dark circle at the bottom of the tray. `lumen`: tray sits inside the window. `mono`: tray sits outside the window, ~12px gap.
4. **Sidebar rows are rounded rects (10-12px), not pills.** Selected row is raised (`.lg-raised`): lighter sheen, bright top rim, tight drop shadow under it. Counts are small circles on the right. Tree depth = indentation + hairline guide.
5. **Pills are for buttons, chips, fields, toggles, segmented controls and toolbars.** Pick the button variant by role and variant: `black` (primary in `lumen`), `raised` (primary in the cool toolbar; neutral secondary in `frost`), `tint` (primary in `frost`), `glass` (quiet secondaries in every variant), `dashed` (link-like action in `mono`). The cool-toolbar primary is light and raised, not black.
6. **Content placement follows the variant.** `lumen`: content on white plates (`.lg-card`) inside a near-opaque main pane. `mono`/`frost`: content cards are glass.
7. **Keep the window chrome.** Gem traffic lights top-left (`TrafficLights`). `mono`: inside the sidebar pane with a sidebar-toggle icon top-right.
8. **Type.** `lumen`: Geist (stand-in for SF Pro), title 30px/500, KPI 68px/300, meta 10-11.5px, numbers in Geist Mono. `mono`/`frost`: Figtree (geometric grotesk), title 40px/400, KPI 86px/400 in #3A3A3A. Use `PageHeader` (or the `.lg-title` / `.lg-subtitle` / `.lg-kpi` classes): sizes and weights come from the variant tokens, so never hard-code them. Small, low-contrast meta text is part of the look; keep it.
9. **Charts are stippled.** `DotHistogram` (rounded-square dots, lit to "now", faint after, thin "now" line with a dark tag + lime dot). List rows use `MiniBars`. Never a stock Recharts/Chart.js look.
10. **Colour comes from tokens only.** Values are pixel-measured (see `references/tokens.md`). One accent per variant: lime (lumen: chips, badges, status dots, the chart's now-dot, the selection ring; never text or large fills), mint (mono: delta text), powder blue (frost: lens fills, sphere).
11. **Motion:** count-up on the KPI (`CountUp`), ~260ms `cubic-bezier(0.22,1,0.36,1)`, lime selection ring on the active queue card. Marketing frames use `ProductShot` (3D tilt on the studio sweep).
12. **Fallbacks stay, invisibly.** Reduced transparency/motion, forced colours and no-backdrop-filter fallbacks exist in `tokens.css` but must not change the default rendering.

## 3. Procedure

### Step 0: Frame
State: variant, screens, stack (default React + Tailwind v4, Next.js App Router or Vite). Map each screen to the closest composition in the rubric and say which.

Then pick the **feel** (`references/look-and-feel.md`): match the customer's own words ("premium", "snappy", "fun") to a preset; for app screens with no feel stated use `calm` (the style's default); for a marketing page with no feel stated ask one plain question. State the preset in one line.

### Step 1: Install
```bash
npm i class-variance-authority clsx tailwind-merge @radix-ui/react-slot lucide-react
npm i @fontsource-variable/geist @fontsource-variable/geist-mono @fontsource-variable/figtree   # or next/font equivalents
npm i motion lenis   # only if you use the look & feel effects
# copy from this skill:
#   assets/tokens.css, assets/theme.css -> app/lg/
#   assets/lib/utils.ts                -> lib/utils.ts (skip if shadcn created it)
#   assets/components/*                -> components/glass/
#   assets/effects/*                   -> components/glass/effects/ (optional look & feel layer)
#   assets/demo/*                      -> starting points for pages
```
`globals.css`:
```css
@import "tailwindcss";
@import "./lg/tokens.css";
@import "./lg/theme.css";
```
Import the three fonts once at the app root (root layout or `main.tsx`), not per page: `import "@fontsource-variable/geist"; import "@fontsource-variable/geist-mono"; import "@fontsource-variable/figtree";`. Put `data-variant` on `<html>` or the page wrapper.

### Step 2: Start from the closest example page
`assets/demo/dashboard-page.tsx` (app console), `mono-dashboard-page.tsx` (gray dashboard), `component-sheet-page.tsx` (control sheet), `toolbar-page.tsx` (floating toolbar), `marketing-page.tsx` (product shot). Change content, keep structure, spacing and classes.

### Step 3: Build new screens from components
`AppShell`, `PageHeader`, `Rail`/`RailItem`, `SidebarSection`/`SidebarRow`/`Identity`, `StatCard` (`layout="hero"` lumen, `"inline"` mono), `DotHistogram` (48-96 columns), `ListRow` (any list: icon tile or initials avatar + trailing slot), `WorkflowRow`, `ApprovalCard` (labels configurable, e.g. Assign / Skip), `Button`/`IconButton`, `Chip`, `Toggle`, `SegmentedControl` (`tint` / `text` / `chips`), `SearchField`, `Toolbar`, `TrafficLights`, `GlassPanel`, `ProductShot`. APIs: `references/components.md`.

### Step 4: Verify fidelity (do not claim done without this)
1. `tsc --noEmit` and the production build pass.
2. Screenshot each screen at 1440px wide (the sidebar appears from 1024px, the rail from 768px), and at 390px. Any headless browser works (Playwright, Puppeteer, Chrome `--screenshot`).
3. `python3 scripts/palette_check.py <screenshot> --variant <lumen|mono|frost|frost-cool>` exits 0 (every required measured colour within Delta E 8). Optional small-area colours (thin text) may read higher; check them by eye.
4. Walk the rubric checklist in `references/fidelity-rubric.md` for the variant and score it (items that do not apply are N/A and leave the denominator). Fix every "no" before reporting.
5. Sanity audit: serve the build (`npx vite preview` or `next start`), then `npm i -D playwright @axe-core/playwright && npx playwright install chromium && node scripts/audit.mjs http://localhost:4173/ ...`. Horizontal overflow and reduced-transparency must pass; axe and glass-count findings are warnings (the style has low-contrast meta text by design). If you cannot install Playwright, check overflow at 390/768/1024/1440 and the reduced-transparency toggle by hand and say so.
6. Report: variant, which composition each screen follows, palette_check output, rubric score, and every deviation from the spec with its reason.

## 4. Do / Don't

| Do | Don't |
| --- | --- |
| Rims + caustic + inner contour + soft shadow | Flat `bg-white/40 backdrop-blur` cards |
| Panes almost the same tone as the backdrop (mono) | Bright white glass on a gray studio |
| Dark rail inside a glass tray, rounded-rect, square active slot | Bare floating dark pill with circular active state |
| Raised rounded-rect selected rows with a shadow | Pill-shaped nav rows |
| Black pills only in `lumen`; light raised primary in the cool toolbar | Black primaries everywhere |
| Stippled dot charts, mono numerals (lumen) | Stock bar/line charts |
| Gem traffic lights, sphere toggle thumbs | Flat circles |
| Original names, data and correctly spelled copy | Names, people, numbers or text taken from any inspiration source |

## 5. Dark theme (extension)
`tokens.css` adds a dark theme, "the same studio at night", tuned on `lumen`: charcoal panes, dimmer rims and caustics kept, lime unchanged, and the black primary pill inverts to a light pill so there is still exactly one high-contrast primary. Turn it on with `data-theme="dark"` on `<html>` (or on/above the `data-variant` element). Follow the system setting with:
```js
const saved = (() => { try { return localStorage.getItem("theme"); } catch { return null; } })();
const dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
document.documentElement.dataset.theme = dark ? "dark" : "light";
```
Components never hard-code light colours: dividers, tiles, hovers, queue cards, marks and dark chips use `bg-lg-tile`, `border-lg-hairline`, `divide-lg-hairline`, `bg-lg-hover`, `bg-lg-queue`, `bg-lg-mark`, `bg-lg-chip-dark`. Keep it that way in new code. The core style is light; report dark mode as an extension.

## 6. Look & feel (extension: motion and interaction presets)
Glass is the look; the feel is how it moves. Five presets, chosen from the customer's plain words: **calm** (default), **crisp**, **tactile**, **cinematic**, **playful**. Wrap the page in `<FeelProvider feel="...">`; existing components follow automatically (`--lg-dur`, `--lg-ease`, `--lg-press`), and `assets/effects/` adds Reveal/Stagger, TextReveal, Spotlight, Magnetic, Tilt, ClickSpark/celebrate and SmoothScroll. Rules that matter most: cinematic and playful are for marketing pages only; one cursor effect per view; never animate blur; no static filter/opacity on an ancestor of glass; everything goes still under reduced motion. For more effects, `references/look-and-feel.md` lists verified picks and install commands from ObsidianUI, Magic UI, Motion Primitives (MIT) and React Bits (MIT + Commons Clause), plus the six-step procedure to restyle any of them as glass.

## 7. File map
- `references/look-and-feel.md`: plain-words intake, the five feel presets, built-in effects, vetted library catalog with licenses and install commands, glass restyle procedure, motion guardrails.
- `references/fidelity-rubric.md`: each composition in words, measured pixel profiles, per-variant checklist and scoring. **Read first.**
- `references/tokens.md`: every token with [M]easured / [G]uess tags.
- `references/components.md`: component APIs and the role each one plays.
- `references/accessibility-and-fallbacks.md`: known contrast gaps in the style, fallbacks that keep the default rendering intact.
- `references/stack-notes.md`: stack, versions, non-React ports, optional refraction.
- `references/sources-and-licensing.md`: style credit, licensing limits, notes on a related library.
- `assets/`: `tokens.css`, `theme.css`, `lib/utils.ts`, `components/*.tsx`, `effects/*.tsx` (+ `THIRD_PARTY.md`), `demo/*.tsx` (incl. `feel-showcase-page.tsx`), `preview*.png` (renders of the example pages), `palette-swatches.png` (token board).
- `scripts/palette_check.py`: colour fidelity check (Pillow only). `scripts/audit.mjs`: Playwright + axe sanity audit.

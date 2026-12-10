# Accessibility and fallbacks

The style includes some low-contrast choices by design. This file lists what that costs, and the fallbacks that exist without changing the default rendering. Tell the user about the gaps in your report; do not silently "fix" them by changing the look.

## Known contrast gaps in the style (WCAG 2.2 AA, computed with the WCAG luminance formula)
| Pair | Ratio (approx.) | Where |
| --- | --- | --- |
| lumen muted `#8A8F96` on `#F5F6F8` | 3.0:1 | datelines, meta, legend (fails body text) |
| mono muted `#5E5E5E` on glass `#A8A8A8` | 2.7:1 | subtitles, section labels |
| mono KPI `#3A3A3A` on `#9C9F9F` | 4.3:1 | large text (86px): passes 3:1 |
| mint text `#A9D8C6` on mono card | 1.7:1 | delta text (fails) |
| lime ring vs white card | 1.5:1 | selection decoration only; keyboard focus stays a 2px ink outline |
| ink `#050B17` on blue lens `#7E97B6` | 6.6:1 | passes |
| white on black pill `#111112` | 18.9:1 | passes |

If the user later wants an accessible build, the fix is token-only: raise `--lg-ink-muted` (lumen `#5B6168` = 5.8:1, mono `#2E2E2E` = 5.7:1) and set mono `--lg-positive-ink` to ink. Components do not need to change.

## What stays in place (no visual change by default)
- Keyboard focus: `2px solid var(--lg-ink)` outline with 2px offset on every interactive element (white on the rail).
- Semantics: `nav` landmarks with labels, `aria-current="page"`, `role="switch"` toggles, `role="radiogroup"` segmented controls with arrow keys, skip link, `<main id="main">`, charts as `role="img"` + summary.
- `prefers-reduced-motion`: durations go to 0; `CountUp` shows the final value.
- `prefers-reduced-transparency` (Chromium only) and `<html data-transparency="reduced">` (manual, `TransparencyToggle`): frost off. The look barely changes because fills are already near-opaque or near-backdrop.
- `@supports not (backdrop-filter)`: frost off.
- `forced-colors: active`: system colours, 1px borders, no shadows.

No-flash script for the manual toggle (put in `<head>`):
```html
<script>
  try { if (localStorage.getItem("lg-transparency") === "reduced") document.documentElement.dataset.transparency = "reduced"; } catch (e) {}
</script>
```

## Performance
This style uses more `backdrop-filter` surfaces than a production build would (window, tray, lens controls). Keep blur at 18px, never animate blur, and test a 5-second scroll in DevTools Performance. If a low-end device janks, set `--lg-blur: 0px` for that device class: on the plain studio sweep the visual difference is small because the look comes from rims and shadows.

## Test recipe
1. `python3 scripts/palette_check.py shot.png --variant <v>`
2. `node scripts/audit.mjs <urls>` (overflow and reduced-transparency are hard failures; axe and glass count are warnings)
3. Keyboard walkthrough; toggle `data-transparency="reduced"`; emulate reduced motion.

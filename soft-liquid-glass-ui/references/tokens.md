# Tokens

Tags: **[M] measured** = pixel-sampled from the style reference (profiles in `fidelity-rubric.md`); **[C] matched** = matched by eye, not measured numerically; **[G] guess** = chosen to approximate something CSS cannot measure (blur radius, alpha, exact radius).

All variables live in `assets/tokens.css` (prefix `--lg-`). Variants are set with `data-variant` on `<html>` or a wrapper; `.lg-studio--cool` modifies `frost` for the floating toolbar.

## Studio sweep
| Token | lumen | mono | frost | frost + cool |
| --- | --- | --- | --- | --- |
| `--lg-studio-top` | #F1F2F4 [G] | #A7A7A7 [M] | #DADADA [M] | #CBD5E1 [M] |
| `--lg-studio` | #E2E3E7 [M] | #949494 [G] | #D3D3D3 [M] | #B8C3D1 [G] |
| `--lg-studio-bottom` | #D9DADF [G] | #7E7E7E [M] | #CDCDCD [M] | #A2AEBE [M] |

## Surfaces
| Token | lumen | mono | frost |
| --- | --- | --- | --- |
| `--lg-window-fill` | #EEEFF1 @ 0.86 [M] | #A8A8A8 @ 0.55 [M] | white @ 0.08 [G] |
| `--lg-pane-fill` | white @ 0.55 [C] | white @ 0.03 [M ~= backdrop] | white @ 0.06 [G] |
| `--lg-main-fill` | #F5F6F8 [M] | white @ 0.04 [M] | white @ 0.08 [G] |
| `--lg-card-fill` | #FFFFFF [C] | black @ 0.035 (#9C9F9F) [M] | black @ 0.025 [G] |

## Ink
| Token | lumen | mono | frost |
| --- | --- | --- | --- |
| `--lg-ink` | #16181A [C] | #101010 [M] | #050B17 [M] (cool: #3E4456 [M]) |
| `--lg-ink-body` | #262A2D [M] | #141414 [C] | #050B17 [M] |
| `--lg-ink-muted` | #8A8F96 [C] | #5E5E5E [C] | #4F5462 [G] |
| `--lg-kpi-color` / weight | ink / 300 [C] | #3A3A3A / 400 [C] | ink / 400 [C] |
| `--lg-title-weight` | 500 [C] | 400 [C] | 600 [C] |

## Glass material (the look)
| Token | lumen | mono | frost | Role |
| --- | --- | --- | --- | --- |
| `--lg-glass-fill` | white @ 0.42 | white @ 0.04 | black @ 0.03 [M: clear glass is darker than the backdrop] | fill |
| `--lg-glass-rim` | white @ 0.95 | white @ 0.55 [M] | white @ 0.85 [M #E0DEDF] | 1px top rim + inset top highlight |
| `--lg-glass-rim-dim` | white @ 0.55 | white @ 0.18 | white @ 0.5 | side/bottom rim |
| `--lg-glass-caustic` | white @ 0.9 | white @ 0.28 | white @ 0.95 [M #FBFBFB] | inner bottom edge |
| `--lg-glass-ring` | white @ 0.45 | white @ 0.12 | white @ 0.5 | `.lg-thick` inner contour (inset 3px) |
| `--lg-glass-drop` | 0 10 30 -12 / .18 | 0 26 60 -14 / .38 [M tray shadow] | 0 12 20 -10 / .28 [M] | drop shadow |
| `--lg-glass-raised-drop` | 0 6 14 -6 / .22 | 0 10 16 -8 / .32 [M 168>135] | = drop | raised rows/pills |
| `--lg-blur` | 18px [G] | 18px [G] | 18px [G] | barely visible on a plain studio |

Material classes: `.lg-glass` (lens), `.lg-thick` (inner contour), `.lg-raised`, `.lg-recessed` (search), `.lg-tint` / `.lg-tint-soft` (blue lens), `.lg-window`, `.lg-pane`, `.lg-main`, `.lg-card`, `.lg-tray`, `.lg-rail`, `.lg-rail-slot-active`, `.lg-black`, `.lg-dashed`, `.lg-sphere` (set `--lg-sphere`), `.lg-count`, `.lg-selected-ring`, `.lg-dof-far`.

## Blue lens (frost) [M]
Body #7E97B6, light mid band #A3B4CA, lower body #7B97BC, lower rim #9FB0CA, bottom edge #8591A6, top rim #BCCDE0. Sphere core #7498D2, lower edge #243F6F. Soft segment #B5C1D1. Text on blue is ink.

## Accents
| Token | lumen | mono | frost |
| --- | --- | --- | --- |
| `--lg-accent` | lime #C7DD45 [M] | mint #A9D8C6 [M] | blue #7498D2 [M] |
| `--lg-accent-bright` | #D1F055 [M] | #C4EAD9 [G] | #7197D3 [M] |
| `--lg-accent-ink` | #1D2108 [G] | mint (used as text) [C] | ink [C] |
| `--lg-primary` | #111112 black pill [C] | white @ 0.3 [G] | #D2DCE5 light raised [M] |
| `--lg-dot` | #161718 [C] | #2A2A2A [G] | #3E4456 [M] |

## Rail
| Token | lumen | mono | frost |
| --- | --- | --- | --- |
| `--lg-rail` | #1C1C1E [C] | #242426 [M] | #202020 [M] |
| `--lg-rail-active` | #3A3A3D [C] | #4A4A4D [C] | #3A3A3D [C] |
| `--lg-tray-fill` | white @ 0.5 | white @ 0.06 | white @ 0.2 |

## Geometry (CSS px, window ~1280-1440 wide)
| Token | lumen | mono | Status |
| --- | --- | --- | --- |
| `--lg-radius-window` | 26 | 24 | [G] from corner curvature |
| `--lg-radius-pane` | 18 | 18 | [G] |
| `--lg-radius-card` | 16 | 14 (frost 22) | [G] |
| `--lg-radius-row` | 10 | 12 | [C] rounded rect, not pill |
| `--lg-radius-rail` | 20 | 20 | [C] |
| rail width / tray ring / gap to window | 52 / 9 / inside | ~60 / 9 / 12 | [M] |
| sidebar row height | 40 | ~46 | [M] |

## Neutral helpers (all variants) and dark theme (extension)
| Token | lumen light | dark | Use |
| --- | --- | --- | --- |
| `--lg-hairline` | black @ .06 | white @ .08 | dividers, borders (`border-lg-hairline`, `divide-lg-hairline`) |
| `--lg-tile` | black @ .045 | white @ .06 | icon tiles, neutral chips, alert strip (`bg-lg-tile`) |
| `--lg-hover` | black @ .035 | white @ .05 | row hover (`bg-lg-hover`) |
| `--lg-queue-card` | #FFFFFF | #232428 | approval cards (`bg-lg-queue`) |
| `--lg-mark` / `-ink` | #1B1B1D / #FFF | #F3F4F6 / #111112 | workspace mark, avatars |
| `--lg-chip-dark` / `-ink` | #151517 / #FFF | #F3F4F6 / #111112 | dark chip, chart now-tag |
| `--lg-count-fill` | black @ .05 | white @ .08 | count badges |
| studio | #F1F2F4 / #E2E3E7 / #D9DADF | #1D1E22 / #141518 / #0C0D0F | sweep |
| main / card | #F5F6F8 / #FFF | #17181B / #1E1F23 | panes |
| ink / body / muted | #16181A / #262A2D / #8A8F96 | #F3F4F6 / #D6D8DD / #9196A0 | text |
| primary pill | black gradient | light gradient (`[data-theme=dark] .lg-black`) | one high-contrast primary |

Dark values are [G]; mono uses white-based tile/hover on its gray glass.

## Type
- lumen: `"Geist Variable"` (SF Pro stand-in) + `"Geist Mono Variable"` for numerals. [G]
- mono / frost: `"Figtree Variable"` (stand-in for the geometric grotesk with round o/e, double-storey a). [G]

## Motion
- `--lg-ease: cubic-bezier(0.22, 1, 0.36, 1)`, `--lg-dur: 260ms` [G]
- KPI count-up over ~1.5 s with an ease-out (`CountUp`) [G]

## Colour check
`scripts/palette_check.py` holds the measured colours per variant and reports Delta E against a screenshot. Every required colour must be within Delta E 8. Optional small-area colours can read higher because quantization blends thin text into its background; check those by eye.

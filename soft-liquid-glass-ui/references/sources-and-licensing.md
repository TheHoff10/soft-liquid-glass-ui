# Sources, licensing and notes on samasante/liquid-glass

## Style credit
The visual style was inspired by an AI-generated UI concept shared by [@x6sense on X](https://x.com/x6sense/status/2128195684805599305). The concept was used as an aesthetic reference only: this skill specifies the style in measured tokens and written descriptions and contains no image data, names, people, numbers or copy from it.

Other references used while building the skill: MDN and caniuse (`backdrop-filter`, `prefers-reduced-transparency`), WebKit bug 245510, Mozilla bug 1961378, Apple's Liquid Glass documentation, the Agent Skills specification (agentskills.io), and the skills documentation from Anthropic, OpenAI, Cursor and xAI (for `PORTABILITY.md`).

## Licensing limits of the look
- This skill reproduces a visual style (layout patterns, material, palette, type roles, components). It does not reproduce any media, names or text. A visual style is generally treated differently from a copied image, but if you ship a commercial product that is a close visual clone of someone else's showcase work, decide that for yourself (not legal advice).
- The inspiration concept is promotional AI-generated imagery; no license was granted for its images and none are included here.
- Build original UI with real content. Do not reuse names, people, emails, numbers or copy from any inspiration source.
- Apple Liquid Glass is a platform material with its own HIG; a web version is an approximation.
- This repository contains only original code, an original token board (hex values), measured colour values, written descriptions of the style, and screenshots of its own example pages. No code from `samasante/liquid-glass`, GlassKit or any CSS generator was copied. `assets/effects/SmoothScroll.tsx` is adapted from ObsidianUI (MIT); see `assets/effects/THIRD_PARTY.md`.

## Notes on `samasante/liquid-glass`: reference only. Do not depend on it for SaaS chrome.

### Facts (from the repository and npm, December 2026)
| Item | Finding |
| --- | --- |
| License | MIT, "Copyright (c) 2026 Sam Asante". Permissive: vendoring with the copyright notice is legally fine |
| Package | `@samasante/liquid-glass` v0.1.1, npm; headless React lens, zero runtime deps, React >= 18 peer |
| Maintenance | Single maintainer, pre-1.0, very few commits; check its current status before relying on it |
| Size | `src/` ~4,650 lines (`Glass.tsx` 1,806 lines, plus WebGL surface, displacement-map rasterizer, motion utils) |
| Quality signals | Typed, thoughtful engineering (SDF displacement map, WebKit-specific workarounds), CI runs typecheck + build only. **No test suite**; cross-browser claims rest on manual Playwright runs of Chromium + WebKit |
| Known issues (open at the time of writing) | WebGL renderer fails permanently under React StrictMode (`loseContext` on dispose kills the reused canvas context; Next.js dev mode enables StrictMode by default); a pixelated-edge report; a performance report |
| Next.js fit | No `"use client"` directives in `src/`: it uses hooks/refs, so every import must sit behind your own client boundary |
| Accessibility | No `prefers-reduced-transparency` / `prefers-reduced-motion` / forced-colors handling in the package (only `aria-hidden` on its internal decorative layers) |
| Docs consistency | README says "works in Chrome, Safari and Firefox" yet also says that, to bend the **live** page, Safari/Firefox need a copy (`refract={node}`), and that plain `<Glass>` only frosts/tints there. `BROWSERS.md` marks Firefox displacement as supported but says it was verified against Chromium and WebKit only |

### How its approach compares to plain `backdrop-filter`
- **Mechanism:** it applies an SVG `feDisplacementMap` as `filter: url()` on the wrapped element (not `backdrop-filter: url()`), with a signed-distance-field displacement map, 3-pass RGB split (chromatic aberration), specular from the map, and a WebGL path for video/canvas. That is why it can refract in Safari/Firefox: `filter: url()` is supported in all three engines, while `backdrop-filter: url()` is Chromium-only (WebKit bug 245510; Mozilla bug 1961378).
- **What it refracts:** content it **wraps** (or a **copy** you hand it), not the arbitrary page behind a fixed nav. A frosted sticky nav or sidebar over scrolling app content is the SaaS case, and that needs `backdrop-filter`. So the library solves a different problem (hero lenses, switches, sliders, video controls) than SaaS chrome.
- **Cost:** SVG filters are GPU-bound; the repo's own `BROWSERS.md` says many or very large lenses cost frames and wide panels (dock bars) should be frost-only. `backdrop-filter: blur()` is cheaper and compositor-friendly but still costs GPU time per surface.
- **Fallback behaviour:** plain `backdrop-filter` degrades to a translucent fill in worst cases and you control that; the library's refraction modes depend on WebKit-specific hacks (1x filter, cache-busting filter ids) that could break with a Safari update, and it has no reduced-transparency path.
- **Look:** convex lens, chromatic rim and dispersion are more "Apple Liquid Glass" than frost. This style's small `frost` controls have lens-like convex highlights, so the library is a legitimate **progressive enhancement for a few controls or a marketing hero**, not the base of the system.

### Recommendation
- **Depend on it?** No. Pre-1.0, one maintainer, no tests, StrictMode bug, no accessibility fallbacks, and it targets lens/refraction, not chrome frosting.
- **Vendor it?** Not by default. If you want refraction on a marketing hero or a few controls, vendor **ideas** (SDF displacement map generation, per-update filter-id bump, 1x in WebKit, shape-only debounced map regeneration) with attribution to Sam Asante (MIT notice kept), isolate it in a client-only component behind `.lg-refract`-style feature gating, and keep the frosted CSS as the baseline.
- **Reference:** yes. Useful for the displacement-map technique, the Safari/WebKit findings in `BROWSERS.md`, and its `examples/` (switch, slider, notification, context menu, video controls).
- Credit lineage noted by its author: Aave's "Building glass for the web" (SDF displacement approach) and `liquid-dom` by Andrew Prifer.

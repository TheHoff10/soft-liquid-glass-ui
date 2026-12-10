# Stack notes

## Decision: React + Tailwind v4 (Next.js App Router or Vite). shadcn/ui optional.

Why it holds up for SaaS: it is the default target of most AI coding tools and templates (so the skill works almost anywhere), Tailwind v4 reads CSS variables natively through `@theme inline`, shadcn components are copied into your repo (you own and restyle them), and Radix gives focus management and ARIA for the hard widgets (dialog, menu, select, tabs). The glass look is a thin layer of CSS variables + a few classes + ~8 small components, so it also ports out of the stack (below).

Dependencies: `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react` (thin-stroke icons), `@radix-ui/react-slot` (`asChild`), and fonts: Geist + Geist Mono (`lumen`) and Figtree (`mono`, `frost`). Use `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, `@fontsource-variable/figtree`, or `next/font` equivalents. `tokens.css` names the families `"Geist Variable"`, `"Geist Mono Variable"`, `"Figtree Variable"` and also reads `--font-geist-sans` / `--font-geist-mono` if you use `next/font`.

## Tested versions
| Package | Version |
| --- | --- |
| react / react-dom | 19.3.1 |
| tailwindcss | 4.3.5 (`@tailwindcss/vite` or `@tailwindcss/postcss`) |
| typescript | 5.9.3 and 7.0.2 (`tsc --noEmit` passes on both) |
| vite | 8.4.1 |
| next | 16.5.0 (App Router, Turbopack) |
| @radix-ui/react-slot | 1.5.1 |
| class-variance-authority / clsx / tailwind-merge | 0.7.1 / 2.1.1 / 3.7.3 |
| lucide-react | 1.88.0 |
| Node | 24 |

The components depend on nothing Next-specific.

If shadcn has migrated your project to the unified `radix-ui` package (`npx shadcn@latest migrate radix`), change the `Slot` import in `GlassPanel.tsx`, `Button.tsx`, `GlassNav.tsx`, `Sidebar.tsx` to `import { Slot } from "radix-ui"`.

## Install in an existing Next.js + shadcn project
1. `npx shadcn@latest init` if not done (writes `components.json`, `lib/utils.ts`, and `@theme inline` in `globals.css`).
2. Copy `assets/tokens.css` and `assets/theme.css` into e.g. `app/lg/`. In `globals.css`, after shadcn's blocks: `@import "./lg/tokens.css"; @import "./lg/theme.css";`. The `:root` block in `theme.css` overwrites shadcn's `--background`, `--card`, `--primary`, `--ring`, `--radius` etc. so generated components inherit the look. Remove shadcn's `.dark` block or leave it unused: the glass dark theme is opt-in via `data-theme="dark"` (SKILL.md section 5).
3. Copy `assets/components/*` to `components/glass/` and `assets/lib/utils.ts` if missing.
4. Fonts: Fontsource imports in the root layout, or `next/font` (`GeistSans.variable`, `GeistMono.variable`, Figtree from `next/font/google`) on `<html className>`.
5. Set `data-variant` and wrap pages in `AppShell` (app), `ProductShot` (marketing) or `.lg-studio`.
6. Run `scripts/palette_check.py` on screenshots and `node scripts/audit.mjs`.

Server/client: `Controls.tsx` (Toggle, SegmentedControl, SearchField), `CountUp` and `TransparencyToggle` are client components. `SidebarSection` uses `useId` (server-safe). The rest have no hooks.

## Tailwind notes (v4)
- `@theme inline` keeps utilities (`text-lg-ink`, `bg-lg-accent`, `rounded-window`, `rounded-row`, `font-num`) pointing at live variables, so `[data-variant]`, `[data-transparency]` and media-query overrides keep working. Without `inline`, the generated `--color-*` variables resolve once at `:root`, so overrides scoped to a subtree (for example a nested `[data-variant]` section) would not apply.
- The material is **plain CSS classes** (`.lg-glass`, `.lg-raised`, `.lg-recessed`, `.lg-tint`, ...) rather than long utility strings: one place to change the recipe and one place the fallbacks live. If you prefer utilities, `@utility lg-glass { ... }` in `theme.css` is equivalent.
- Tailwind v3: replace `@theme inline` with `theme.extend.colors/borderRadius/boxShadow` in `tailwind.config`, keep `tokens.css` unchanged, and replace `duration-(--x)` style arbitrary values with `[...]` syntax. Opacity-modifier utilities on token colours need colors defined as `rgb(var(--x) / <alpha-value>)` in v3.

## Non-React adaptations
The material is just CSS; only the components are React.
- **Plain HTML/CSS:** link `tokens.css`, set `data-variant`, use the classes (`lg-studio`, `lg-window`, `lg-pane`, `lg-main`, `lg-card`, `lg-glass lg-thick`, `lg-raised`, `lg-recessed`, `lg-tint`, `lg-black`, `lg-tray` + `lg-rail`, `lg-sphere`). Pill buttons: `border-radius: 9999px` plus the material class.
- **Vue/Nuxt, Svelte/SvelteKit, Astro, Solid, Angular:** reuse `tokens.css` as-is, translate each component to a template using the same class names (components are thin wrappers). Keep the same ARIA contracts (`aria-current`, `aria-label` on `nav`, `role="switch"`). Tailwind is optional; without it, write the handful of layout utilities in plain CSS.
- **Web components:** put `.lg-*` classes in a shared stylesheet adopted into shadow roots (`adoptedStyleSheets`); remember that custom properties inherit through shadow DOM but class selectors do not.
- **React Native / mobile:** no `backdrop-filter`. Use platform materials: iOS 26 Liquid Glass via SwiftUI `.glassEffect()` (Apple API), or blur libraries such as `expo-blur` (not verified here). Keep the same token values for plates, ink, radii.
- **SwiftUI (native Apple):** `Text("Approve").padding().glassEffect(.regular.interactive())` (Apple API). On Apple platforms, apply it wherever this style uses glass.
- **Safari native material (reported, unverified):** community examples use `-apple-visual-effect: -apple-system-glass-material` in Safari on new OS versions, with the CSS recipe as fallback (CodePen "Apple Liquid Glass CSS fallback" by devyatov). Treat as progressive enhancement behind `@supports`.
- **Figma (guess):** Background Blur 20-40 + 20-40% white fill + 1px inner shadow (white 20-40%, Y=1) + drop shadow (Y 16-24, blur 40-60, 8-12% black). Figma's native Glass effect can get closer; still rebuild components yourself.

## Browser support for the pieces (as of December 2026, from MDN, caniuse and the WebKit and Mozilla bug trackers)
| Feature | Chromium | Safari | Firefox |
| --- | --- | --- | --- |
| `backdrop-filter: blur() saturate()` | yes (76+) | yes; unprefixed since 18, `-webkit-` needed before | yes (103+) |
| `backdrop-filter: url(#svg)` (refraction in the backdrop) | yes | no (WebKit bug 245510 open; not shipped at the time of writing) | not reliable: Mozilla bug 1961378 ("backdrop-filter gets ignored if it would fall back to a blob image"); secondary sources report the whole declaration (blur included) is dropped |
| `filter: url(#svg)` on the element itself | yes | yes | yes |
| `prefers-reduced-transparency` | 119+ | no | no (flag only) |
| `navigator.userAgentData` (Chromium detection) | yes | no | no |

Test `backdrop-filter` behaviour on real desktop browsers: headless browsers without GPU compositing can drop backdrop filters entirely, which says nothing about real users.

## Optional refraction recipe (Chromium only)
Rules: frost first, refraction only as an additive class, small elements only (pills, toolbars, a hero lens), never large panels.
```css
/* base: works everywhere */
.lg-glass { /* from tokens.css */ }
/* additive: only if JS sets the class */
.lg-refract .lg-lens {
  -webkit-backdrop-filter: url(#lg-lens) blur(2px) saturate(160%);
  backdrop-filter: url(#lg-lens) blur(2px) saturate(160%);
}
```
```html
<svg width="0" height="0" aria-hidden="true">
  <filter id="lg-lens" x="0" y="0" width="100%" height="100%">
    <!-- placeholder map (verified to render in Chromium). For a true lens edge, replace with an
         feImage displacement map (signed-distance-field rim) as in public CodePen "liquid glass" refraction demos. -->
    <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="1" seed="2" result="n" />
    <feDisplacementMap in="SourceGraphic" in2="n" scale="24" xChannelSelector="R" yChannelSelector="G" />
  </filter>
</svg>
<script>
  if (navigator.userAgentData?.brands?.some((b) => b.brand === "Chromium"))
    document.documentElement.classList.add("lg-refract");
</script>
```
Why JS and not `@supports`: `@supports (backdrop-filter: url(#x))` only tests that the value parses, which is true in browsers that then draw nothing. Every browser on iOS is WebKit (except EU alternative engines), so Chrome on iPhone also gets frost only.
Reduced transparency must also remove the lens: `[data-transparency="reduced"] .lg-lens { backdrop-filter: none }`.

## Alternatives considered
- **A glass React library (`samasante/liquid-glass`)**: reference only. See `sources-and-licensing.md`.
- **Vite + React SPA:** fine; same CSS and components (drop `next/font`, use `geist` via CSS or Fontsource; `"use client"` lines are ignored). Use `@tailwindcss/vite`.
- **CSS-in-JS / Panda / vanilla-extract:** port the tokens; keep the classes.

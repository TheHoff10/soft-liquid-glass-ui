# Look & feel (motion and interaction presets)

**Extension.** The core style has one feel: calm (count-up, gentle settles, a lime selection ring). Everything else here is an optional layer on top of the glass look. Glass styling (tokens, materials, components) never changes with the feel; only motion and interaction do.

Customers rarely know the vocabulary ("spring damping", "scroll-linked reveal"). They say how it should *feel*. This file turns those words into a preset, the effects that come with it, and where to get more.

## 1. Intake: plain words to a preset

1. If the brief already describes a feel ("make it feel premium", "snappy for power users"), match it with the table below or `feelFromWords(text)` from `effects/feel.tsx`. Say which preset you picked and why in one line.
2. If it does not, and the work is a marketing page, ask ONE question in the customer's language: *"How should it feel when someone uses it: calm and clean, fast and snappy, satisfying and physical, dramatic and premium, or fun and bouncy?"* For app screens, default to **calm** without asking.
3. No match, a tie, or "I don't know" means **calm** (the style's default).
4. One preset per page. You may borrow ONE effect from another preset for a single element (e.g. calm page with a magnetic primary CTA). Never mix two full presets.

| Preset | Words that map here | What the customer will notice | Allowed on |
| --- | --- | --- | --- |
| **calm** (default) | calm, clean, professional, trustworthy, minimal, quiet, focused, serene, elegant, Apple-like, simple, reassuring | slow and soft: content drifts up into place, numbers count up unhurried | app + marketing |
| **crisp** | fast, snappy, efficient, sharp, technical, no-nonsense, productive, precise, responsive, power user, "like Linear", developer | no waiting: content is simply there, numbers show at once, clicks answer instantly | app + marketing |
| **tactile** | satisfying, physical, touchable, tactile, hardware, solid, crafted, premium feel, delightful, juicy, real, springy | controls lean toward the cursor, cards tilt and catch light, presses spring back | app + marketing |
| **cinematic** | premium, luxurious, dramatic, immersive, wow, launch, story, cinematic, high-end, editorial, impressive, flagship | smooth scrolling, headlines arrive word by word, light follows the cursor across the glass | marketing only |
| **playful** | fun, friendly, joyful, playful, energetic, bold, quirky, youthful, cheerful, bouncy, lively, whimsical | bouncy motion, sparks on click, a small celebration on success | marketing only |

If a customer asks for cinematic or playful on an app screen, use **tactile** for the app and keep the bigger preset for its marketing pages; say so.

## 2. The numbers behind each preset

| | calm | crisp | tactile | cinematic | playful |
| --- | --- | --- | --- | --- | --- |
| UI transition (hover, press, toggles) | 320 ms ease-out | 160 ms | 280 ms | 600 ms long ease-out | 420 ms overshoot |
| Reveal duration / travel / stagger | 900 ms / 18 px / 120 ms | 120 ms / 0 px (fade only) / 15 ms | 280 ms spring / 10 px / 50 ms | 700 ms / 24 px + 6 px blur / 90 ms | spring / 16 px / 70 ms |
| Choreography delays (`delayScale`) | ×1.3 | ×0.1 | ×0.8 | ×1.4 | ×1 |
| KPI count-up (`countMs`) | 1800 ms | none (shows at once) | 1000 ms | 2200 ms | 1200 ms |
| Measured: hero text fully in / number done | 0.92 s / 1.5 s | 0.14 s / instant | 0.40 s / 0.9 s | 0.83 s / 1.8 s | 0.58 s / 1.0 s |
| Spring (physical effects) | n/a | n/a | stiffness 380, damping 24 | 140 / 22 | 260 / 12 (bouncy) |
| Press scale | 0.98 | 0.97 | 0.96 | 0.98 | 0.94 |
| Headline | fade | none | fade | word by word | word by word (springy) |
| Cursor effect | none | none | magnetic lean max 6 px, tilt 6° | spotlight, magnetic lean max 4 px, tilt 3° | magnetic lean max 10 px, tilt 8° |
| Scroll | native | native | native | smooth (Lenis) | native |
| Celebration | none | none | none | none | sparks + burst |

CSS side: `[data-feel="..."]` in `tokens.css` sets `--lg-dur`, `--lg-ease`, `--lg-press`, so every existing `.lg-transition` and button press follows the feel with no code change. JS side: `FEELS` in `effects/feel.tsx`.

## 3. Built-in effects (glass-styled, in `assets/effects/`)

Install: copy `assets/effects/` to `components/glass/effects/`; `npm i motion lenis` (verified with motion 15.0.1 and lenis 1.3.30). Import from `@/components/glass/effects`.

| Component | Feel(s) that turn it on | Use it for |
| --- | --- | --- |
| `FeelProvider feel="..."` | all | wrap the page; sets `data-feel`, provides config, switches to "still" under reduced motion |
| `Reveal`, `Stagger` | all except still | sections and card grids entering on scroll |
| `TextReveal` | calm (fade), cinematic/playful (words) | the one hero headline |
| `Spotlight` | cinematic (or `force`) | light + rim highlight following the cursor inside a glass surface |
| `Magnetic` | tactile, cinematic, playful | ONE primary CTA per view. A nudge, not a drag: lean capped at 4-10 px, fades out within 60 px, measured from the resting position |
| `Tilt` | tactile, cinematic, playful | feature cards, product shots |
| `ClickSpark`, `celebrate(el)` | playful | primary button clicks; success moments |
| `SmoothScroll` | cinematic | page root (adapted from ObsidianUI, MIT, see `effects/THIRD_PARTY.md`) |
| `CountUp` (components) | all | KPIs (part of the core style). Pass `durationMs={useFeel().countMs}`; 0 shows the number at once |

Showcase: `assets/demo/feel-showcase-page.tsx` (type a description, the page replays in that feel). Live: https://thehoff10.github.io/soft-liquid-glass-ui/

## 4. More effects from vetted libraries

All five install through the shadcn CLI, which copies source into the project (no runtime lock-in). Licenses are as stated in each repository's LICENSE file (December 2026); check them again before you ship.

| Library | License | Install pattern |
| --- | --- | --- |
| ObsidianUI | MIT | `npx shadcn@latest add "https://www.obsidianui.dev/r/<name>.json"` |
| Magic UI | MIT | `npx shadcn@latest add "https://magicui.design/r/<name>.json"` |
| Motion Primitives | MIT | `npx shadcn@latest add "https://motion-primitives.com/c/<name>.json"` |
| React Bits | MIT + Commons Clause (use in products; do not resell the components themselves) | `npx shadcn@latest add "https://reactbits.dev/r/<Component>-TS-TW"` |
| Animate UI | MIT + Commons Clause | use the install command on the component's docs page |
| Aceternity UI | own "Aceternity License"; Pro tier is paid | opt-in only, when the customer asks for it by name and accepts the license |

Picks per preset (names verified in each registry):

| Preset | ObsidianUI | Magic UI | Motion Primitives | React Bits |
| --- | --- | --- | --- | --- |
| calm | `status-bars`, `flip-text` | `blur-fade`, `number-ticker`, `animated-list` | `in-view`, `animated-number`, `text-effect` | `FadeContent`, `CountUp`, `ScrollReveal` |
| crisp | `text-stream` | `animated-list`, `number-ticker` | `sliding-number`, `text-roll` | `Counter`, `TextType` |
| tactile | `raised-button`, `interactive-hover-button`, `discover-button` | `magic-card`, `glare-hover`, `dock` | `magnetic`, `tilt`, `dock` | `Magnet`, `TiltedCard`, `SpecularButton`, `GlassSurface`, `GlassIcons`, `ElasticSlider` |
| cinematic | `smooth-scroll` (built in), `parallax-slider`, `hover-img`, `split-showcase`, `liquid-metal` | `text-reveal`, `light-rays`, `progressive-blur`, `border-beam`, `aurora-text` | `spotlight`, `progressive-blur`, `text-scramble` | `SplitText`, `BlurText`, `ScrollFloat`, `LightRays` |
| playful | `click-spark`, `loaders-gooey-blobs`, `draggable-marquee` | `confetti`, `cool-mode`, `sparkles-text`, `ripple-button`, `rainbow-button` | `text-shimmer`, `morphing-dialog` | `ClickSpark`, `BounceCards`, `GooeyNav` |

Heavy (WebGL / three.js / shaders): ObsidianUI `v-prism`, `art-gallery`, `liquid-metal`; React Bits `FluidGlass` and most Backgrounds. Use only on marketing heroes, at most one per page, with a static fallback image under reduced motion. ObsidianUI `click-spark` and `v-prism` import `next-themes` (Next.js only).

## 5. Making a library component look like glass (do this every time)

1. Install it, then read the whole file before using it.
2. Replace hard-coded colours (`bg-zinc-900`, `text-white`, `#0a0a0a`, `border-neutral-800`, gradients in purple/blue) with skill tokens: `bg-lg-tile`, `text-lg-ink`, `text-lg-muted`, `border-lg-hairline`, `bg-lg-chip-dark`, accent `var(--lg-accent)`.
3. Put surfaces on the materials: cards `lg-card`, floating controls `lg-glass lg-thick`, raised/selected `lg-raised`, pills `rounded-pill`. Remove the library's own shadows and borders.
4. Take timing from the feel: `useFeelTransition()` or `var(--lg-dur)` / `var(--lg-ease)`; delete hard-coded durations.
5. Reduced motion: wrap it so it renders its final state when `useFeel().name === "still"`.
6. Check light AND dark, then run `scripts/palette_check.py` (the glass colours must still pass) and the overflow check at 390 px.

## 6. Guardrails

- **Feels must be tellable apart.** If two presets look the same on a page, the page has no motion that shows the difference: give it at least one entrance (Reveal/TextReveal) and one counted number, and pass `countMs` and the feel-scaled delays through.
- **Magnetic is a nudge.** Never measure the moving element (it chases the cursor); keep the cap at or under 10 px.

- **Never animate blur.** Not `backdrop-filter`, not the `blur` on glass. Animate `transform` and `opacity` only (content `filter: blur` during a cinematic reveal is the one exception, and it must end at `filter: none`).
- **Backdrop-root gotcha.** `filter`, `opacity < 1`, `mask`, `clip-path` or `mix-blend-mode` on an ANCESTOR makes glass inside it render flat. Reveal and TextReveal clear their filter when done; do the same for any library wrapper.
- One cursor effect per view (spotlight OR magnetic CTA OR custom cursor). No custom cursors on app screens.
- One heavy background (shader/WebGL/particles) per page, marketing only.
- Motion must never hide content: anything that reveals on scroll is visible with JS off and under reduced motion.
- Commons Clause libraries (React Bits, Animate UI): fine inside a product or site; not for redistributing the components as a kit.
- Report the feel in your summary: preset, effects used, any library components and their licenses.

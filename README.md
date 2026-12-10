# soft-liquid-glass-ui

A portable AI design skill that makes Claude, ChatGPT/Codex, Cursor and Grok Build produce a specific look: **soft liquid glass**. That means studio-lit gray backdrops, thick lens-glass panes with bright rims, a dark rail in a glass tray, rounded raised rows and stippled dot charts. It also has an optional **look & feel** layer that turns plain words ("calm", "snappy", "premium", "fun") into motion and interaction presets.

**Live reference:** [Look & feel showcase](https://thehoff10.github.io/soft-liquid-glass-ui/) · [App mock (Orbit)](https://thehoff10.github.io/soft-liquid-glass-ui/orbit/)

Both pages are built from this skill's own components and support light and dark mode. On the showcase, type how a product should feel and the page replays in that feel.

![App console example in the lumen variant](soft-liquid-glass-ui/assets/preview.png)

## What's in the skill

| | |
| --- | --- |
| **Three variants** | `lumen` (light app, lime accents), `mono` (mid-gray monochrome glass), `frost` (thick clear and blue lens controls). Every colour is a measured token. |
| **Dark theme** | "The same studio at night", an opt-in extension of the light core style. |
| **Components** | React 19 + Tailwind v4: app shell, rail, sidebar rows, buttons, chips, toggles, segmented controls, search, KPI card, dot histogram, list rows, approval cards, traffic lights, product-shot frame. |
| **Look & feel** | Five presets (calm, crisp, tactile, cinematic, playful) chosen from the customer's own words. Includes built-in effects (reveal, text reveal, spotlight, magnetic, tilt, sparks, smooth scroll) and a vetted catalog of extra effects from ObsidianUI, Magic UI, Motion Primitives and React Bits, with licenses and install commands. |
| **Verification** | `fidelity-rubric.md` (the style described in words and numbers), `palette_check.py` (Delta E colour check against the measured tokens), `audit.mjs` (overflow, reduced transparency, axe). |

## Install

The skill is the [`soft-liquid-glass-ui/`](soft-liquid-glass-ui/) folder. Keep that folder name; the Agent Skills spec requires it to match the skill's `name`.

```bash
git clone https://github.com/TheHoff10/soft-liquid-glass-ui
cp -r soft-liquid-glass-ui/soft-liquid-glass-ui ~/.claude/skills/        # Claude Code (all projects)
# or: <repo>/.claude/skills/, ~/.codex/skills/, <repo>/.cursor/skills/, ~/.agents/skills/, ~/.grok/skills/
```

For upload-based tools (claude.ai, ChatGPT Skills), zip the folder so it is the zip's single top level:

```bash
zip -r soft-liquid-glass-ui.zip soft-liquid-glass-ui
```

Per-tool steps, including fallbacks for plans without skills: [`PORTABILITY.md`](soft-liquid-glass-ui/PORTABILITY.md).

Then ask for UI work in plain words, e.g. *"Build a settings page in the liquid glass style, calm and professional"* or *"A launch page for our app that feels premium and dramatic."*

## Rebuild the live pages

```bash
cd examples
npm install
npm run build      # writes docs/index.html (showcase) and docs/orbit/index.html (app mock)
npm run dev        # local preview (add --mode orbit for the app mock)
```

GitHub Pages serves `docs/` from `main`.

## Credits and licensing

- **This repo:** MIT, see [LICENSE](LICENSE).
- **Style credit:** inspired by an AI-generated UI concept shared by [@x6sense on X](https://x.com/x6sense/status/2128195684805599305). No images, names, people, numbers or copy from it are included; the skill describes the style in measured tokens and words, and every example uses original content. See [`sources-and-licensing.md`](soft-liquid-glass-ui/references/sources-and-licensing.md).
- **ObsidianUI:** `assets/effects/SmoothScroll.tsx` is adapted from [ObsidianUI](https://github.com/Atharvsinh-codez/ObsidianUI) (MIT); the notice is in [`THIRD_PARTY.md`](soft-liquid-glass-ui/assets/effects/THIRD_PARTY.md).
- **Library catalog:** the libraries listed in `look-and-feel.md` are not bundled. They are installed per project through the shadcn CLI under their own licenses. React Bits and Animate UI use MIT + Commons Clause.
- **Fonts:** Geist, Geist Mono and Figtree (SIL Open Font License), loaded via Fontsource in the examples.

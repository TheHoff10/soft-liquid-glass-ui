# Portability: using `soft-liquid-glass-ui` everywhere

The skill follows the open **Agent Skills** format (agentskills.io): a folder named exactly like the skill, containing `SKILL.md` (YAML frontmatter `name` + `description`, then Markdown), plus `references/`, `assets/`, `scripts/`. Keep the folder name **`soft-liquid-glass-ui`** (the spec requires `name` to match the parent directory). The zip `soft-liquid-glass-ui.zip` has that folder as its single top level.

Nothing in the skill depends on one vendor. If a tool cannot read skills natively, fall back to: paste `SKILL.md` as instructions + attach `references/` and `assets/` files as context. For replication quality, always include `references/fidelity-rubric.md` and the `assets/preview*.png` renders: they are the only visual target that ships with the skill.

## Get it
- Repo: https://github.com/TheHoff10/soft-liquid-glass-ui (the skill is the `soft-liquid-glass-ui/` folder at the repo root).
- Clone and copy: `git clone https://github.com/TheHoff10/soft-liquid-glass-ui && cp -r soft-liquid-glass-ui/soft-liquid-glass-ui ~/.claude/skills/` (swap the target folder for your tool, below).
- Zip for upload-based tools: from the repo root, `zip -r soft-liquid-glass-ui.zip soft-liquid-glass-ui` (one top-level folder, as the upload flows require).
- Live reference pages: https://thehoff10.github.io/soft-liquid-glass-ui/ (look & feel) and https://thehoff10.github.io/soft-liquid-glass-ui/orbit/ (app mock).

## Claude (claude.ai, Claude Projects, Claude Code)
- **claude.ai skill upload:** Settings > Capabilities: enable *Code execution and file creation*; then Customize > Skills > `+` > *Create skill* > *Upload a skill* and choose `soft-liquid-glass-ui.zip` (the ZIP must contain the skill folder as its top level, not loose files). Availability depends on plan and org-admin settings.
- **Claude Code:** copy the folder to `~/.claude/skills/soft-liquid-glass-ui/` (all projects) or `<repo>/.claude/skills/soft-liquid-glass-ui/` (one repo, commit it to share with the team). Invoke by asking for liquid-glass UI work or `/soft-liquid-glass-ui`.
- **Claude Projects (no skills UI):** add `SKILL.md` text to the Project instructions and upload `references/*.md` (fidelity-rubric.md first), `assets/tokens.css`, `assets/theme.css`, `assets/components/*.tsx`, `assets/demo/*.tsx` and the `preview*.png` files to Project knowledge. Mention "follow the SKILL.md procedure".

## ChatGPT / Codex
- **ChatGPT Skills** (documented for eligible Business, Enterprise, Healthcare and Edu workspaces, subject to admin settings): Plugins in the sidebar > Skills tab > Add > *Upload from your computer* > `soft-liquid-glass-ui.zip` (one top-level folder, exactly one `SKILL.md`). ChatGPT scans uploaded skills before enabling them.
- **Plus/Pro or workspaces without Skills (fallback):** create a Project. Put a short instruction block in the Project instructions: "For any UI work, follow the attached SKILL.md (soft-liquid-glass-ui). Use assets/tokens.css, theme.css and components/*.tsx as the base. Tag guesses." Upload `SKILL.md`, `references/` (fidelity-rubric.md first), the `assets/` text files and the `preview*.png` images as Project files. Custom GPTs: same, via Knowledge.
- **Codex CLI/app:** copy the folder to `~/.codex/skills/soft-liquid-glass-ui/` or the repo's `.agents/skills/`; Codex detects changes automatically (restart if it does not).
- **OpenAI API:** upload the zip to `/v1/skills` (zip with one top-level folder; limits per OpenAI docs: 50 MB zip, 500 files).

## Cursor and Grok Build (Agents Window)
- Project: `<repo>/.cursor/skills/soft-liquid-glass-ui/` or `<repo>/.agents/skills/soft-liquid-glass-ui/`. Commit it so Cloud Agents see it (user-level skills are not copied to Cloud Agents or remote SSH sessions).
- User-level on your machine: `~/.cursor/skills/soft-liquid-glass-ui/` or `~/.agents/skills/soft-liquid-glass-ui/` (`~/.agents/skills/` is read by both Grok Build surfaces).
- Grok Build terminal UI: `~/.grok/skills/soft-liquid-glass-ui/` or `./.grok/skills/...`.
- Both also read `.claude/skills/` and `.codex/skills/`, so one copy under `.claude/skills/` works in Cursor, Grok Build and Claude Code.
- Optional frontmatter useful in Cursor/Grok: `paths: "**/*.tsx, **/*.css"` to surface the skill only when touching UI files (we left it off so it can also trigger from a brief), or `disable-model-invocation: true` to make it manual-only (`/soft-liquid-glass-ui`).
- **As a Cursor rule instead of a skill:** create `.cursor/rules/liquid-glass.mdc` with `alwaysApply: false`, a one-line description, and "Read .cursor/skills/soft-liquid-glass-ui/SKILL.md before UI work".
- Invoke explicitly by typing `/` in Agent chat and picking `soft-liquid-glass-ui`.

## Grok Bot
Create a skill (via the Skill/skill-authoring flow) with name `soft-liquid-glass-ui`, the `description` and body from `SKILL.md`, and attach or keep the folder on the box at a stable path (for example `~/skills/soft-liquid-glass-ui/`) so the bot can read `references/*` and copy `assets/*` into a project when a design task starts. When a Grok Bot delegates code to Cursor cloud agents, include in the brief: "Follow `.cursor/skills/soft-liquid-glass-ui/SKILL.md`" and make sure the folder is committed in that repo (cloud agents do not inherit local user skills).

## Updating
Version is in `SKILL.md` frontmatter `metadata.version`. Edit tokens in `assets/tokens.css` first, then `references/tokens.md` (keep the measured/matched/guess tags), then components. Optional look & feel layer: `assets/effects/` needs `npm i motion lenis`; `effects/THIRD_PARTY.md` carries the MIT notice for the adapted ObsidianUI code and must ship with it.

Re-run: typecheck, build, screenshots + `scripts/palette_check.py` (needs Python 3 + Pillow), the rubric in `references/fidelity-rubric.md`, and `scripts/audit.mjs` before re-zipping.

## Safety note for uploads
ChatGPT and Claude both warn to review third-party skills before installing. This one contains two scripts: `scripts/audit.mjs` (Node; launches a local headless browser against URLs you pass) and `scripts/palette_check.py` (Python; reads one local image). Neither makes network calls of its own.

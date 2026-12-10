# Components

All in `assets/components/` (React 18/19, TypeScript, Tailwind v4, `class-variance-authority`, `@radix-ui/react-slot`, `lucide-react` icons at stroke 1.5-1.6). Install as `components/glass/` with `lib/utils.ts`; import from `@/components/glass`. Client components: `Controls.tsx` (Toggle, SegmentedControl, SearchField), `CountUp.tsx`, `TransparencyToggle.tsx`.

| Component | Role | Key props |
| --- | --- | --- |
| `AppShell` | window, bezel, panes, rail placement | `railPlacement: "inset"` (lumen) / `"outside"` (mono), `rail`, `sidebar`, `windowTools`, `trafficLights`, `mobileNav` |
| `ProductShot` | marketing product shot | `tilt` (deg) |
| `Rail`, `RailItem` | dark rail in a glass tray | `logo`, `footer` (settings circle); item `label`, `icon`, `active` |
| `Toolbar` | floating stadium toolbar | `aria-label` (required) |
| `SidebarSection`, `SidebarRow`, `Identity` | sidebar groups, rows, tree, avatar / workspace mark | row `icon`, `count`, `dot`, `active` (raised), `depth` 0-3; identity `square` (lumen) |
| `Button` | all pill buttons | `variant: black / raised / tint / glass / dashed / ghost / onDark`, `size: xs-xl / icon`, `kbd` ("Esc"), `icon`, `asChild` |
| `IconButton` | toolbar circles, refresh | `label`, `icon`, `size`, `thick` |
| `Chip` | status, delta, legend | `tone: accent / positive / neutral / dark / legend`, `size`, `dot` |
| `Toggle` | sphere toggles | `label`, `showLabel`, `checked`/`defaultChecked`, `onCheckedChange` |
| `SegmentedControl` | lens segments, text segments, range chips | `look: tint / text / chips`, `options`, `label` |
| `SearchField` | recessed search; sidebar search | `size: sm / lg`, `icon`, `kbd` ("⌘K") |
| `StatCard` | hero KPI | `layout: hero` (lumen: legend, tools, side `stats`, chart child) / `inline` (mono) |
| `CountUp` | KPI count-up | `value`, `durationMs` |
| `DotHistogram` | stippled column chart | `values` 0..1 (use 48-96 columns; dot size = width / columns), `rows`, `now`, `nowLabel`, `axis`, `summary` |
| `MiniBars` | workflow-row sparkline | `values`, `summary` |
| `PageHeader` | page title block | `title`, `subtitle`, `eyebrow`, `actions` (sizes from variant tokens) |
| `ListRow` | any list (people, jobs, files) | `icon` or `initials`, `title`, `meta`, `bars?`, `trailing` |
| `WorkflowRow` | status list row (ListRow preset) | `icon`, `name`, `meta`, `bars`, `status`, `statusTone` |
| `ApprovalCard` | approval queue card | `meta`, `title`, `description`, `selected` (lime ring), `approveLabel`, `declineLabel`, `declineKbd` |
| `TrafficLights` | window buttons | `tone: gem / flat` |
| `GlassPanel`, `Card` | any surface | `tone: glass / raised / recessed / tint / window / pane / main / card`, `radius`, `thick` |
| `TransparencyToggle` | fallback only | - |

## Look & feel effects (`assets/effects/`, optional; needs `motion` and `lenis`)
| Component | What it does | Key props |
| --- | --- | --- |
| `FeelProvider` | applies a preset (calm / crisp / tactile / cinematic / playful); "still" under reduced motion | `feel` |
| `feelFromWords(text)` | maps a customer's description to a preset | - |
| `Reveal`, `Stagger` | enter on scroll, feel-timed; clears filter when done | `delay`, `as` |
| `TextReveal` | headline fade or word-by-word | `text`, `as`, `delay` |
| `Spotlight` | cursor glow + rim highlight inside a glass surface | `size`, `force` |
| `Magnetic` | control leans toward the cursor | `strength`, `range` |
| `Tilt` | 3D tilt with specular glare | `max`, `glare` |
| `ClickSpark`, `celebrate(el)` | accent sparks on click, burst on success | - |
| `SmoothScroll` | Lenis smooth scrolling (cinematic); adapted from ObsidianUI (MIT) | - |
See `references/look-and-feel.md` for when each is allowed.

## Composition recipes
- **App console (`lumen`):** `AppShell railPlacement="inset"` > `StatCard layout="hero"` with `DotHistogram` + incident strip > two cards (`WorkflowRow` list, `ApprovalCard` list). See `demo/dashboard-page.tsx`.
- **Gray dashboard (`mono`):** `AppShell railPlacement="outside"` with `Rail logo footer`, sidebar of `SidebarSection`s + a tree inside a `.lg-card`, main with `StatCard layout="inline"` + `Button variant="dashed"`. See `demo/mono-dashboard-page.tsx`.
- **Control sheet (`frost`):** `Button tint` + `Button raised lg-thick`, `SearchField size="lg"`, `SegmentedControl tint/text`, `Toggle`. See `demo/component-sheet-page.tsx`.
- **Floating toolbar (`frost` + cool):** `Toolbar` with `IconButton size="lg"` x3 + `Button raised`. See `demo/toolbar-page.tsx`.

## Extending
- New surface: pick an existing material class; do not invent new fills.
- New control: lens pill = `lg-glass lg-thick rounded-pill`; raised = `lg-raised`; recessed = `lg-recessed`.
- New chart: dots (`DotHistogram`-style), mono numerals, faint future, lime "now".
- Run `palette_check.py` and the rubric after every new screen.

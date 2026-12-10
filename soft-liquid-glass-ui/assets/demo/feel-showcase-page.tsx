/**
 * Look & feel showcase (marketing page, variant "lumen"). Type how the product should feel in plain words,
 * or pick a preset; the page replays in that feel. Shows every effect in assets/effects.
 */
import * as React from "react";
import { ArrowRight, Check, GitBranch, Moon, Rocket, ShieldCheck, Sparkles, Sun, Undo2, Wand2 } from "lucide-react";
import {
  Button, Chip, CountUp, DotHistogram, IconButton, SearchField, SegmentedControl, Toolbar,
} from "@/components/glass";
import {
  ClickSpark, FEELS, FeelProvider, Magnetic, Reveal, SmoothScroll, Spotlight, Stagger, TextReveal, Tilt, celebrate,
  feelFromWords, useFeel, type FeelName,
} from "@/components/glass/effects";

const NAMES = Object.keys(FEELS) as FeelName[];
const bars = Array.from({ length: 56 }, (_, i) => Math.min(1, 0.06 + 0.82 * Math.exp(-Math.pow((i - 27) / 5, 2)) + 0.42 * Math.exp(-Math.pow((i - 37) / 3.5, 2)) + 0.18 * Math.exp(-Math.pow((i - 8) / 3, 2))));

function EffectList() {
  const f = useFeel();
  const on = [
    f.effects.reveal && "content fades in as you scroll",
    f.effects.textReveal === "words" && "headline arrives word by word",
    f.effects.textReveal === "fade" && "headline fades in",
    f.effects.spotlight && "light follows the cursor on glass",
    f.effects.magnetic > 0 && "main button leans toward the cursor",
    f.effects.tilt > 0 && "cards tilt with a glare",
    f.effects.smoothScroll && "smooth scrolling",
    f.effects.sparks && "sparks on click, celebration on success",
  ].filter(Boolean) as string[];
  return (
    <ul className="mt-2 flex flex-wrap gap-1.5">
      {on.map((t) => (
        <li key={t}><Chip tone="neutral" size="sm">{t}</Chip></li>
      ))}
      {f.name === "still" ? <li><Chip tone="neutral" size="sm">motion off (reduced motion)</Chip></li> : null}
    </ul>
  );
}

function Page({ theme, toggle }: { theme: string; toggle: () => void }) {
  const f = useFeel();
  const cta = React.useRef<HTMLButtonElement>(null);
  const [done, setDone] = React.useState(false);

  return (
    <SmoothScroll>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-14 md:pt-20">
        <Reveal>
          <Chip tone="neutral" size="md" dot="var(--lg-accent)">Orbit 3.0 is here</Chip>
        </Reveal>
        <TextReveal
          text="Ship every release with a clear view of what is live."
          className="mt-5 max-w-3xl text-[clamp(34px,5.4vw,60px)] font-medium leading-[1.04] tracking-[-0.035em] text-lg-ink [text-wrap:balance]"
          delay={0.1}
        />
        <Reveal delay={0.25}>
          <p className="mt-5 max-w-xl text-[17px] text-lg-muted">
            Canaries, approvals and rollbacks in one calm console. Built for platform teams who would rather ship than babysit dashboards.
          </p>
        </Reveal>
        <Reveal delay={0.35} className="mt-7 flex flex-wrap items-center gap-3">
          <Magnetic>
            <ClickSpark>
              <Button variant="black" size="lg" icon={<Rocket />}>Start free</Button>
            </ClickSpark>
          </Magnetic>
          <Button variant="glass" size="lg">Book a demo</Button>
        </Reveal>

        <Reveal delay={0.45} className="mt-12">
          <div className="lg-window p-2.5">
            <Spotlight />
            <div className="flex h-6 items-center gap-[7px] px-2" aria-hidden="true">
              {["#d98a9a", "#e2c07a", "#8fd0b4"].map((c) => (
                <span key={c} className="lg-sphere size-[11px]" style={{ ["--lg-sphere" as string]: c } as React.CSSProperties} />
              ))}
            </div>
            <div className="lg-main grid gap-6 p-5 md:grid-cols-[14rem_minmax(0,1fr)]">
              <div>
                <p className="text-[13px] font-medium text-lg-ink">Deploys today</p>
                <p className="lg-kpi mt-3 text-[64px]"><CountUp value={128} durationMs={f.countMs} /></p>
                <p className="mt-3 flex items-center gap-2 text-[11px] text-lg-muted"><Chip tone="accent" size="sm">+ 18%</Chip> vs last week</p>
              </div>
              <DotHistogram className="h-auto w-full self-end" values={bars} rows={14} now={34} nowLabel="NOW" summary="Sample chart: deploys per half hour, peaking late morning." />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-5 py-10">
        <Reveal><h2 className="lg-title max-w-xl [text-wrap:balance]">Less watching. More shipping.</h2></Reveal>
        <Stagger className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            { icon: <Sparkles />, t: "Canaries that promote themselves", d: "Clean for 30 minutes? Orbit moves traffic forward and tells you after." },
            { icon: <ShieldCheck />, t: "One queue for approvals", d: "Releases, migrations and key rotations wait in one place, with context." },
            { icon: <Undo2 />, t: "Roll back in one click", d: "Every deploy keeps its previous build warm, so undo takes seconds." },
          ].map((c) => (
            <Tilt key={c.t} className="h-full">
              <article className="lg-card relative h-full p-6">
                <Spotlight />
                <span aria-hidden="true" className="grid size-10 place-items-center rounded-[12px] bg-lg-tile text-lg-ink [&_svg]:size-5">{c.icon}</span>
                <h3 className="mt-5 text-[17px] font-medium text-lg-ink">{c.t}</h3>
                <p className="mt-2 text-[15px] text-lg-muted">{c.d}</p>
              </article>
            </Tilt>
          ))}
        </Stagger>
      </section>

      {/* Numbers */}
      <section className="mx-auto max-w-6xl px-5 py-10">
        <Stagger className="grid gap-4 sm:grid-cols-3">
          {[
            { v: 42, s: "%", l: "fewer rollbacks after the first month" },
            { v: 18, s: " min", l: "median time to restore" },
            { v: 3, s: "×", l: "more releases per week" },
          ].map((n) => (
            <div key={n.l} className="lg-glass lg-thick rounded-card p-6">
              <p className="lg-kpi text-[48px]"><CountUp value={n.v} durationMs={f.countMs} />{n.s}</p>
              <p className="mt-2 text-[14px] text-lg-muted">{n.l}</p>
            </div>
          ))}
        </Stagger>
        <p className="mt-3 text-[12px] text-lg-muted">Sample figures for a fictional product.</p>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <Reveal><h2 className="lg-title max-w-xl [text-wrap:balance]">From merge to 100% without a war room.</h2></Reveal>
        <Stagger className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { n: "1", t: "Merge", d: "Orbit builds the change, runs your checks and prepares a canary." },
            { n: "2", t: "Watch", d: "Traffic moves 5% → 25% → 50% while error budgets and latency are compared to the last release." },
            { n: "3", t: "Promote or roll back", d: "Clean canaries promote on their own. Anything odd pauses and lands in one review queue." },
          ].map((s) => (
            <div key={s.n} className="lg-glass lg-thick h-full rounded-card p-6">
              <span className="lg-kpi text-[40px]">{s.n}</span>
              <h3 className="mt-3 text-[17px] font-medium text-lg-ink">{s.t}</h3>
              <p className="mt-2 text-[15px] text-lg-muted">{s.d}</p>
            </div>
          ))}
        </Stagger>
      </section>

      {/* Fits your stack */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:items-center">
          <Reveal>
            <h2 className="lg-title [text-wrap:balance]">Fits the pipeline you already have.</h2>
            <p className="mt-3 max-w-md text-[16px] text-lg-muted">Orbit reads from your CI and talks to your clusters. Nothing to migrate, nothing to rewrite.</p>
          </Reveal>
          <Stagger className="flex flex-wrap gap-2" itemClassName="">
            {["Git hosting", "CI pipelines", "Container registries", "Kubernetes", "Serverless", "Feature flags", "Metrics", "Tracing", "Paging", "Team chat", "SSO", "Audit export"].map((t) => (
              <span key={t} className="lg-glass inline-flex h-10 items-center gap-2 rounded-pill px-4 text-[14px] text-lg-ink">
                <GitBranch aria-hidden="true" className="size-4 text-lg-muted" /> {t}
              </span>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Pricing */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <Reveal><h2 className="lg-title text-center">Simple pricing.</h2></Reveal>
        <Stagger className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { t: "Starter", p: "$0", u: "up to 5 people", f: ["Unlimited deploys", "Canary rollouts", "7-day history"], hot: false },
            { t: "Team", p: "$12", u: "per person / month", f: ["Everything in Starter", "Approval queue", "Auto-promote rules", "90-day history"], hot: true },
            { t: "Enterprise", p: "Let's talk", u: "volume pricing", f: ["SSO and audit export", "Dedicated region", "Uptime commitment"], hot: false },
          ].map((c) => (
            <Tilt key={c.t} className="h-full">
              <article className={"lg-card relative flex h-full flex-col p-6 " + (c.hot ? "lg-selected-ring" : "")}>
                <Spotlight />
                <div className="flex items-center justify-between">
                  <h3 className="text-[17px] font-medium text-lg-ink">{c.t}</h3>
                  {c.hot ? <Chip tone="accent" size="sm">Most teams</Chip> : null}
                </div>
                <p className="mt-4"><span className="lg-kpi text-[40px]">{c.p}</span> <span className="text-[13px] text-lg-muted">{c.u}</span></p>
                <ul className="mt-5 flex flex-1 flex-col gap-2 text-[14px] text-lg-body">
                  {c.f.map((x) => (
                    <li key={x} className="flex items-center gap-2"><Check aria-hidden="true" className="size-4 text-lg-muted" /> {x}</li>
                  ))}
                </ul>
                <Button variant={c.hot ? "black" : "glass"} size="md" className="mt-6 w-full">{c.p === "Let's talk" ? "Contact sales" : "Choose " + c.t}</Button>
              </article>
            </Tilt>
          ))}
        </Stagger>
        <p className="mt-3 text-center text-[12px] text-lg-muted">Sample pricing for a fictional product.</p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 py-16">
        <Reveal><h2 className="lg-title">Questions</h2></Reveal>
        <Stagger className="mt-6 flex flex-col gap-3" itemClassName="">
          {[
            ["Do we have to change our CI?", "No. Orbit listens to the pipelines you already run and takes over from the moment a build is ready."],
            ["What happens when a canary looks bad?", "The rollout pauses at its current traffic step and the release lands in the review queue with the evidence attached."],
            ["Can we keep humans in the loop?", "Yes. Any environment can require one or two approvals, and auto-promote can be switched off per service."],
            ["Where is our data kept?", "In the region you choose. Enterprise plans can pin a dedicated region."],
          ].map(([q, a]) => (
            <details key={q} className="lg-card group p-5">
              <summary className="cursor-pointer list-none text-[16px] font-medium text-lg-ink">{q}</summary>
              <p className="mt-2 text-[15px] text-lg-muted">{a}</p>
            </details>
          ))}
        </Stagger>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-10">
        <Reveal>
          <div className="lg-window relative overflow-hidden p-10 text-center">
            <Spotlight size={420} />
            <h2 className="lg-title mx-auto max-w-lg [text-wrap:balance]">Ready when your next release is.</h2>
            <p className="mx-auto mt-3 max-w-md text-[16px] text-lg-muted">Free for teams of five. No card needed.</p>
            <div className="mt-6 flex justify-center">
              <Magnetic>
                <Button
                  ref={cta}
                  variant="black"
                  size="lg"
                  onClick={() => {
                    setDone(true);
                    if (f.effects.sparks) celebrate(cta.current);
                  }}
                  icon={done ? undefined : <ArrowRight />}
                >
                  {done ? "You're on the list" : "Create workspace"}
                </Button>
              </Magnetic>
            </div>
          </div>
        </Reveal>
        <div className="mt-6 flex justify-center">
          <Toolbar aria-label="Theme" className="gap-1 p-1.5">
            <IconButton size="sm" label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} icon={theme === "dark" ? <Sun /> : <Moon />} onClick={toggle} />
          </Toolbar>
        </div>
      </section>
    </SmoothScroll>
  );
}

export default function FeelShowcasePage() {
  const [feel, setFeel] = React.useState<FeelName>("calm");
  const [words, setWords] = React.useState("");
  const [theme, setTheme] = React.useState(() => document.documentElement.dataset.theme ?? "light");
  const toggle = () => {
    const t = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    setTheme(t);
  };
  const label = (n: FeelName) => FEELS[n].label;

  return (
    <div data-variant="lumen" className="lg-studio">
      <FeelProvider feel={feel}>
        {/* Feel picker: plain words in, preset out */}
        <div className="sticky top-0 z-30 px-3 pt-3">
          <div className="lg-glass lg-thick mx-auto flex max-w-6xl flex-wrap items-center gap-3 rounded-[22px] p-3">
            <span className="flex items-center gap-2 pl-1 text-[13px] font-medium text-lg-ink">
              <Wand2 aria-hidden="true" className="size-4" /> Feel
            </span>
            <form
              className="min-w-0 flex-1 basis-56"
              onSubmit={(e) => {
                e.preventDefault();
                if (words.trim()) setFeel(feelFromWords(words));
              }}
            >
              <SearchField
                label="Describe how it should feel"
                placeholder="Describe it: e.g. premium and dramatic"
                value={words}
                onChange={(e) => setWords(e.target.value)}
              />
            </form>
            <SegmentedControl label="Feel preset" look="chips" options={NAMES.map(label)} value={label(feel)} onValueChange={(l) => setFeel(NAMES.find((n) => label(n) === l) ?? "calm")} />
          </div>
          <div className="mx-auto max-w-6xl px-2 pt-2" aria-live="polite">
            <p className="text-[12.5px] text-lg-body"><b className="font-medium">{FEELS[feel].label}:</b> {FEELS[feel].promise}</p>
            <EffectList />
          </div>
        </div>
        {/* key replays every entrance animation when the feel changes */}
        <Page key={feel} theme={theme} toggle={toggle} />
      </FeelProvider>
    </div>
  );
}

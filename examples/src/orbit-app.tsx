import * as React from "react";
import {
  Activity, BarChart3, Boxes, ChevronDown, ChevronsUpDown, Clock3, Cloud, Folder, Gauge, GitBranch, KeyRound,
  LineChart, Moon, Plus, Rocket, Search, Server, Settings2, ShieldCheck, SlidersHorizontal, Sun, TriangleAlert,
  Undo2, Workflow,
} from "lucide-react";
import {
  AppShell, ApprovalCard, Button, Chip, CountUp, DotHistogram, IconButton, Identity, ListRow, PageHeader, Rail,
  RailItem, SearchField, SegmentedControl, SidebarRow, SidebarSection, StatCard, Toggle, Toolbar,
} from "@/components/glass";

/* ------------------------------------------------------------------ */
/* Routing (plain #name hashes) and theme                              */
/* ------------------------------------------------------------------ */
type View = "overview" | "pipelines" | "config";
const VIEWS: View[] = ["overview", "pipelines", "config"];
const readView = (): View => {
  const h = location.hash.slice(1) as View;
  return VIEWS.includes(h) ? h : "overview";
};
const go = (v: View) => {
  location.hash = v;
};

type Mode = "light" | "dark" | "system";
const resolve = (m: Mode) => {
  if (m !== "system") return m;
  const viewer = (window as unknown as { __viewerTheme?: string | null }).__viewerTheme;
  if (viewer === "dark" || viewer === "light") return viewer;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

function useTheme() {
  const [mode, setMode] = React.useState<Mode>(() => {
    try {
      const s = localStorage.getItem("orbit-theme");
      if (s === "light" || s === "dark") return s;
    } catch {
      /* storage unavailable */
    }
    return "system";
  });
  const [theme, setTheme] = React.useState(() => document.documentElement.dataset.theme ?? resolve(mode));

  React.useEffect(() => {
    const apply = () => {
      const t = resolve(mode);
      document.documentElement.dataset.theme = t;
      setTheme(t);
    };
    apply();
    try {
      if (mode === "system") localStorage.removeItem("orbit-theme");
      else localStorage.setItem("orbit-theme", mode);
    } catch {
      /* storage unavailable */
    }
    const mq = matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", apply);
    // The host viewer may set data-theme on <html>; keep the icon in sync with what is shown.
    const watcher = new MutationObserver(() => setTheme(document.documentElement.dataset.theme ?? "light"));
    watcher.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      mq.removeEventListener("change", apply);
      watcher.disconnect();
    };
  }, [mode]);

  return { mode, setMode, theme, toggle: () => setMode(theme === "dark" ? "light" : "dark") };
}

/* ------------------------------------------------------------------ */
/* Sample data (fictional)                                             */
/* ------------------------------------------------------------------ */
const deploysPerBucket = Array.from({ length: 72 }, (_, i) => {
  const morning = 0.95 * Math.exp(-Math.pow((i - 31) / 4.2, 2)); // ~10:20
  const afternoon = 0.72 * Math.exp(-Math.pow((i - 45) / 4.8, 2)); // ~15:00
  const night = 0.16 * Math.exp(-Math.pow((i - 7) / 2.4, 2)); // scheduled jobs ~02:20
  return Math.min(1, 0.04 + morning + afternoon + night);
});

type Service = { name: string; meta: string; bars: number[]; status: string; tone: "accent" | "dark" | "neutral" };
const SERVICES: Record<string, Service[]> = {
  Production: [
    { name: "checkout-api", meta: "v8.3.1 · canary 25% · 6 min ago", bars: [0.4, 0.5, 0.6, 0.5, 0.7, 0.9, 1, 0.8, 0.9, 0.7, 0.6, 0.8], status: "Canary paused", tone: "dark" },
    { name: "payments-worker", meta: "v4.12.0 · canary 50% · 31 min ago", bars: [0.3, 0.4, 0.3, 0.5, 0.4, 0.5, 0.6, 0.5, 0.4, 0.5, 0.6, 0.5], status: "Ready to promote", tone: "accent" },
    { name: "search-indexer", meta: "v2.40.2 · 100% · 2 h ago", bars: [0.5, 0.5, 0.6, 0.5, 0.5, 0.6, 0.5, 0.5, 0.6, 0.5, 0.5, 0.6], status: "Stable", tone: "accent" },
    { name: "notifications", meta: "v1.9.7 · 100% · yesterday", bars: [0.2, 0.3, 0.2, 0.3, 0.2, 0.4, 0.3, 0.2, 0.3, 0.2, 0.3, 0.2], status: "Stable", tone: "accent" },
  ],
  Staging: [
    { name: "checkout-api", meta: "v8.4.0-rc.2 · 14 min ago", bars: [0.6, 0.7, 0.5, 0.8, 0.6, 0.7, 0.9, 0.6, 0.7, 0.8, 0.6, 0.7], status: "Testing", tone: "neutral" },
    { name: "ledger", meta: "v3.0.0-beta.5 · 1 h ago", bars: [0.3, 0.2, 0.4, 0.3, 0.5, 0.4, 0.3, 0.2, 0.4, 0.3, 0.2, 0.3], status: "Stable", tone: "accent" },
  ],
  Preview: [
    { name: "web · pr-2291", meta: "feat/new-billing-page · 3 min ago", bars: [0.2, 0.4, 0.6, 0.3, 0.2, 0.5, 0.7, 0.4, 0.3, 0.2, 0.4, 0.6], status: "Building", tone: "neutral" },
  ],
};

type Review = { id: string; meta: string; title: string; description: string; action: string };
const REVIEWS: Review[] = [
  { id: "r1", meta: "Production · 3 min ago", title: "Promote payments-worker v4.12.0", description: "Canary clean for 30 min · 0 errors · p95 −8 ms", action: "Promoted" },
  { id: "r2", meta: "Production · 22 min ago", title: "Run migration 0193_add_ledger_index", description: "Online migration · est. 4 min · no lock", action: "Approved" },
  { id: "r3", meta: "Staging · 1 h ago", title: "Rotate API keys for billing-sandbox", description: "Requested by Security · expires in 6 h", action: "Approved" },
];

type Pipeline = { name: string; branch: string; duration: string; when: string; status: "Running" | "Passed" | "Failed"; bars: number[] };
const PIPELINES: Pipeline[] = [
  { name: "checkout-api", branch: "main", duration: "6m 41s", when: "running", status: "Running", bars: [0.5, 0.6, 0.5, 0.7, 0.6, 0.5, 0.6, 0.8, 0.6, 0.5, 0.6, 0.7] },
  { name: "payments-worker", branch: "main", duration: "4m 12s", when: "31 min ago", status: "Passed", bars: [0.4, 0.4, 0.5, 0.4, 0.4, 0.5, 0.4, 0.4, 0.5, 0.4, 0.4, 0.4] },
  { name: "web", branch: "feat/new-billing-page", duration: "2m 03s", when: "running", status: "Running", bars: [0.3, 0.3, 0.4, 0.3, 0.3, 0.3, 0.4, 0.3, 0.3, 0.4, 0.3, 0.3] },
  { name: "ledger", branch: "release/3.0", duration: "9m 55s", when: "1 h ago", status: "Failed", bars: [0.7, 0.8, 0.7, 0.9, 1, 0.8, 0.9, 1, 0.9, 0.8, 1, 0.9] },
  { name: "search-indexer", branch: "main", duration: "3m 20s", when: "2 h ago", status: "Passed", bars: [0.4, 0.3, 0.4, 0.4, 0.3, 0.4, 0.4, 0.3, 0.4, 0.4, 0.3, 0.4] },
  { name: "notifications", branch: "main", duration: "1m 48s", when: "yesterday", status: "Passed", bars: [0.2, 0.2, 0.3, 0.2, 0.2, 0.2, 0.3, 0.2, 0.2, 0.2, 0.3, 0.2] },
  { name: "auth-gateway", branch: "fix/token-refresh", duration: "5m 02s", when: "running", status: "Running", bars: [0.5, 0.4, 0.5, 0.5, 0.6, 0.5, 0.4, 0.5, 0.5, 0.6, 0.5, 0.5] },
  { name: "mobile-bff", branch: "main", duration: "7m 30s", when: "yesterday", status: "Failed", bars: [0.6, 0.7, 0.6, 0.7, 0.8, 0.7, 0.6, 0.7, 0.8, 0.7, 0.9, 1] },
];
const toneFor = (s: Pipeline["status"]) => (s === "Passed" ? "accent" : s === "Failed" ? "dark" : "neutral") as "accent" | "dark" | "neutral";

/* ------------------------------------------------------------------ */
/* Views                                                               */
/* ------------------------------------------------------------------ */
function useNow() {
  const [now, setNow] = React.useState(() => new Date());
  React.useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}
const fmtDate = (d: Date) =>
  `${d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })} · ${d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`;
const fmtTime = (d: Date) => d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

function ThemeButton({ theme, toggle }: { theme: string; toggle: () => void }) {
  return (
    <IconButton
      size="sm"
      label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      icon={theme === "dark" ? <Sun /> : <Moon />}
      onClick={toggle}
    />
  );
}

function Overview({ theme, toggle }: { theme: string; toggle: () => void }) {
  const now = useNow();
  const nowBucket = Math.min(71, Math.floor((now.getHours() * 60 + now.getMinutes()) / 20));
  const [env, setEnv] = React.useState("Production");
  const [queue, setQueue] = React.useState(REVIEWS);
  const [last, setLast] = React.useState<{ review: Review; verb: string } | null>(null);
  const [paused, setPaused] = React.useState(false);

  const act = (r: Review, verb: string) => {
    setQueue((q) => q.filter((x) => x.id !== r.id));
    setLast({ review: r, verb });
  };
  const undo = () => {
    if (!last) return;
    setQueue((q) => REVIEWS.filter((r) => r.id === last.review.id || q.some((x) => x.id === r.id)));
    setLast(null);
  };

  return (
    <>
      <PageHeader
        eyebrow="Platform / Summary"
        title="Deploys"
        subtitle={fmtDate(now)}
        actions={
          <>
            <SegmentedControl label="Range" look="chips" options={["24h", "7d", "30d"]} />
            <ThemeButton theme={theme} toggle={toggle} />
            <Button variant="black" size="sm" icon={<Plus />}>New release</Button>
          </>
        }
      />

      <StatCard
        className="mt-4"
        label="Deploys today"
        value={<CountUp value={128} />}
        delta="+ 18%"
        deltaNote="vs last week"
        legend={
          <>
            <Chip tone="legend" size="sm" dot="var(--lg-dot)">Deploys</Chip>
            <Chip tone="legend" size="sm" dot="#b9bcc2">Scheduled</Chip>
            <Chip tone="legend" size="sm" dot="#e0675a">Rolled back</Chip>
            <Chip tone="legend" size="sm" dot="var(--lg-accent)">Canary</Chip>
          </>
        }
        tools={
          <>
            <div className="lg-glass hidden items-center gap-0.5 rounded-pill p-0.5 sm:flex">
              <span className="lg-raised grid size-6 place-items-center rounded-pill"><BarChart3 aria-hidden="true" className="size-3.5" /></span>
              <span className="grid size-6 place-items-center text-lg-muted"><LineChart aria-hidden="true" className="size-3.5" /></span>
              <span className="grid size-6 place-items-center text-lg-muted"><Clock3 aria-hidden="true" className="size-3.5" /></span>
            </div>
            <Button variant="glass" size="xs">Deploy log <ChevronDown aria-hidden="true" className="size-3" /></Button>
          </>
        }
        stats={[["Change failure rate", "2.1%"], ["Lead time", "3.4 h"], ["Time to restore", "18 min"]]}
      >
        <DotHistogram
          className="h-auto w-full"
          values={deploysPerBucket}
          rows={18}
          now={nowBucket}
          nowLabel={`NOW ${fmtTime(now)}`}
          axis={["00", "04", "08", "12", "16", "20", "24"]}
          summary="Deploys per 20 minutes today: a small batch around 02:00, a main peak near 10:20 and a second near 15:00; 128 so far."
        />
        <div className="mt-3 flex flex-wrap items-center gap-3 rounded-[12px] bg-lg-tile px-3 py-2">
          <span aria-hidden="true" className="grid size-6 place-items-center rounded-[7px] bg-lg-chip-dark text-lg-chip-dark-ink">
            <TriangleAlert className="size-3.5" />
          </span>
          <p className="min-w-0 basis-[calc(100%-2.5rem)] text-[11.5px] text-lg-body sm:flex-1 sm:basis-0">
            {paused ? (
              <><b className="font-medium">Rollout paused for checkout-api.</b> <span className="text-lg-muted">Traffic held at 25% until you resume.</span></>
            ) : (
              <><b className="font-medium">checkout-api canary error rate is 1.8% (budget 1%).</b> <span className="text-lg-muted">Promotion will stop at 25% traffic.</span></>
            )}
          </p>
          <Button variant="black" size="xs" onClick={() => setPaused((p) => !p)}>{paused ? "Resume rollout" : "Pause rollout"}</Button>
          <Button variant="glass" size="xs">Inspect</Button>
        </div>
      </StatCard>

      <div className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <section className="lg-card p-4">
          <header className="flex items-center justify-between gap-3">
            <h2 className="text-[13px] font-medium text-lg-ink">Services</h2>
            <Button variant="glass" size="xs" onClick={() => go("pipelines")}>All pipelines</Button>
          </header>
          <div role="tablist" aria-label="Environment" className="mt-2 flex gap-4 text-[11.5px]">
            {Object.keys(SERVICES).map((e) => (
              <button
                key={e}
                role="tab"
                type="button"
                aria-selected={env === e}
                onClick={() => setEnv(e)}
                className={env === e ? "border-b border-lg-ink pb-1 text-lg-ink" : "pb-1 text-lg-muted hover:text-lg-ink"}
              >
                {e} {SERVICES[e].length}
              </button>
            ))}
          </div>
          <ul className="mt-1 divide-y divide-lg-hairline">
            {SERVICES[env].map((s) => (
              <ListRow key={s.name + s.meta} icon={<Server />} title={s.name} meta={s.meta} bars={s.bars} trailing={<Chip tone={s.tone} size="sm">{s.status}</Chip>} />
            ))}
          </ul>
        </section>

        <section className="lg-card p-4" aria-live="polite">
          <header className="flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-[13px] font-medium text-lg-ink">
              Needs review <Chip tone="accent" size="sm">{queue.length}</Chip>
            </h2>
            <Button variant="glass" size="xs">View all <ChevronDown aria-hidden="true" className="size-3" /></Button>
          </header>
          {last ? (
            <p className="mt-3 flex items-center justify-between gap-2 rounded-[10px] bg-lg-tile px-3 py-2 text-[11.5px] text-lg-body">
              <span className="min-w-0 truncate">{last.verb}: {last.review.title}</span>
              <button type="button" onClick={undo} className="inline-flex shrink-0 items-center gap-1 font-medium text-lg-ink">
                <Undo2 aria-hidden="true" className="size-3.5" /> Undo
              </button>
            </p>
          ) : null}
          <div className="mt-3 flex flex-col gap-2.5">
            {queue.length === 0 ? (
              <p className="grid min-h-40 place-items-center rounded-[13px] border border-dashed border-lg-hairline text-[12.5px] text-lg-muted">
                Nothing to review right now.
              </p>
            ) : (
              queue.map((r, i) => (
                <ApprovalCard
                  key={r.id}
                  selected={i === 0}
                  meta={r.meta}
                  title={r.title}
                  description={r.description}
                  approveLabel={r.action === "Promoted" ? "Promote" : "Approve"}
                  declineLabel="Hold"
                  onApprove={() => act(r, r.action)}
                  onDecline={() => act(r, "Held")}
                />
              ))
            )}
          </div>
        </section>
      </div>
      <p className="mt-4 text-[11px] text-lg-muted">Sample data for a fictional product.</p>
    </>
  );
}

function Pipelines({ theme, toggle }: { theme: string; toggle: () => void }) {
  const [q, setQ] = React.useState("");
  const [filter, setFilter] = React.useState("All");
  const rows = PIPELINES.filter(
    (p) =>
      (filter === "All" || p.status === filter) &&
      (p.name + " " + p.branch).toLowerCase().includes(q.trim().toLowerCase()),
  );
  const running = PIPELINES.filter((p) => p.status === "Running").length;
  return (
    <>
      <PageHeader
        eyebrow="Platform / Pipelines"
        title="Pipelines"
        subtitle={`${PIPELINES.length} pipelines · ${running} running`}
        actions={
          <>
            <ThemeButton theme={theme} toggle={toggle} />
            <Button variant="black" size="sm" icon={<Plus />}>New pipeline</Button>
          </>
        }
      />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <SearchField label="Filter pipelines" placeholder="Filter by name or branch" icon={<Search />} value={q} onChange={(e) => setQ(e.target.value)} className="w-full max-w-sm" />
        <SegmentedControl label="Status" look="chips" options={["All", "Running", "Passed", "Failed"]} value={filter} onValueChange={setFilter} />
      </div>
      <section className="lg-card mt-4 px-4 py-1">
        {rows.length ? (
          <ul className="divide-y divide-lg-hairline">
            {rows.map((p) => (
              <ListRow
                key={p.name + p.branch}
                icon={<GitBranch />}
                title={p.name}
                meta={`${p.branch} · ${p.duration} · ${p.when}`}
                bars={p.bars}
                trailing={<Chip tone={toneFor(p.status)} size="sm">{p.status}</Chip>}
              />
            ))}
          </ul>
        ) : (
          <div className="grid min-h-48 place-items-center gap-2 py-10 text-center">
            <p className="text-[13px] text-lg-muted">No pipelines match “{q}”.</p>
            <Button variant="glass" size="xs" onClick={() => { setQ(""); setFilter("All"); }}>Clear filters</Button>
          </div>
        )}
      </section>
      <p className="mt-4 text-[11px] text-lg-muted">Sample data for a fictional product.</p>
    </>
  );
}

function Config({ mode, setMode, theme, toggle }: { mode: Mode; setMode: (m: Mode) => void; theme: string; toggle: () => void }) {
  const [region, setRegion] = React.useState("us-east");
  const [saved, setSaved] = React.useState(false);
  const label = { light: "Light", dark: "Dark", system: "System" } as const;
  const fromLabel = (l: string) => (Object.keys(label) as Mode[]).find((k) => label[k] === l) ?? "system";

  const Row = ({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) => (
    <div className="flex flex-wrap items-center justify-between gap-4 py-4">
      <div className="min-w-0 max-w-md">
        <p className="text-[13.5px] font-medium text-lg-ink">{title}</p>
        <p className="mt-0.5 text-[12px] text-lg-muted">{hint}</p>
      </div>
      {children}
    </div>
  );

  return (
    <>
      <PageHeader
        eyebrow="Platform / Config"
        title="Workspace config"
        subtitle="Rollout rules and appearance for the platform team"
        actions={<ThemeButton theme={theme} toggle={toggle} />}
      />
      <form
        className="mt-4 grid gap-3 lg:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          setSaved(true);
        }}
        onChange={() => setSaved(false)}
      >
        <section className="lg-card px-5 py-1">
          <h2 className="pt-4 text-[13px] font-medium text-lg-ink">Rollouts</h2>
          <div className="divide-y divide-lg-hairline">
            <Row title="Auto-promote clean canaries" hint="Promote after 30 minutes with no error-budget burn.">
              <Toggle label="Auto-promote clean canaries" defaultChecked onCheckedChange={() => setSaved(false)} />
            </Row>
            <Row title="Two approvals for production" hint="Releases and migrations need a second reviewer.">
              <Toggle label="Two approvals for production" defaultChecked onCheckedChange={() => setSaved(false)} />
            </Row>
            <Row title="Post deploy summaries to chat" hint="One message per release in #deploys.">
              <Toggle label="Post deploy summaries to chat" onCheckedChange={() => setSaved(false)} />
            </Row>
          </div>
        </section>
        <section className="lg-card px-5 py-1">
          <h2 className="pt-4 text-[13px] font-medium text-lg-ink">Defaults</h2>
          <div className="divide-y divide-lg-hairline">
            <Row title="Primary region" hint="Where canaries start.">
              <SegmentedControl label="Primary region" look="chips" options={["us-east", "eu-west", "ap-south"]} value={region} onValueChange={(v) => { setRegion(v); setSaved(false); }} />
            </Row>
            <Row title="Appearance" hint="System follows your device setting.">
              <SegmentedControl label="Appearance" look="chips" options={["Light", "Dark", "System"]} value={label[mode]} onValueChange={(l) => setMode(fromLabel(l))} />
            </Row>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-lg-hairline py-4">
            <span aria-live="polite" className="mr-auto text-[12px] text-lg-muted">{saved ? "Saved." : ""}</span>
            <Button variant="glass" size="sm" type="reset" onClick={() => { setRegion("us-east"); setSaved(false); }}>Discard</Button>
            <Button variant="black" size="sm" type="submit">Save changes</Button>
          </div>
        </section>
      </form>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Shell                                                               */
/* ------------------------------------------------------------------ */
export function App() {
  const [view, setView] = React.useState<View>(readView);
  const t = useTheme();

  React.useEffect(() => {
    const on = () => {
      setView(readView());
      document.getElementById("main")?.scrollTo?.({ top: 0 });
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  const nav: { v: View; label: string; icon: React.ReactNode }[] = [
    { v: "overview", label: "Summary", icon: <Gauge /> },
    { v: "pipelines", label: "Pipelines", icon: <Workflow /> },
    { v: "config", label: "Config", icon: <Settings2 /> },
  ];

  const rail = (
    <Rail aria-label="Workspace" footer={<SlidersHorizontal aria-hidden="true" className="size-[18px] text-white/80" />}>
      {nav.map((n) => (
        <RailItem key={n.v} label={n.label} icon={n.icon} active={view === n.v} onClick={() => go(n.v)} />
      ))}
      <RailItem label="Releases" icon={<Rocket />} />
      <RailItem label="Environments" icon={<Cloud />} />
      <RailItem label="Packages" icon={<Boxes />} />
      <RailItem label="Activity" icon={<Activity />} />
    </Rail>
  );

  const sidebar = (
    <div className="flex h-full flex-col gap-2">
      <button type="button" className="flex items-center justify-between rounded-row px-1 py-1 text-left">
        <Identity square initials="O" name="Orbit" meta="Platform team" />
        <ChevronsUpDown aria-hidden="true" className="size-4 text-lg-muted" />
      </button>
      <SearchField label="Search" placeholder="Search" icon={<Search />} kbd="⌘K" />
      <nav aria-label="Sections" className="mt-1 flex flex-col gap-0.5">
        {nav.map((n) => (
          <SidebarRow key={n.v} active={view === n.v} icon={n.icon} onClick={() => go(n.v)}>
            {n.label}
          </SidebarRow>
        ))}
        <SidebarRow icon={<ShieldCheck />} count={3}>Reviews</SidebarRow>
      </nav>
      <SidebarSection label="Right now">
        <SidebarRow dot="var(--lg-accent)" count={4}>Deploying</SidebarRow>
        <SidebarRow dot="#b9bcc2" count={7}>Queued</SidebarRow>
        <SidebarRow dot="#e0675a" count={2}>Failed today</SidebarRow>
      </SidebarSection>
      <SidebarSection label="Environments" action={<Plus aria-hidden="true" className="size-3.5 text-lg-muted" />}>
        <SidebarRow icon={<Folder />}>Production</SidebarRow>
        <SidebarRow depth={1} icon={<Server />}>us-east-1</SidebarRow>
        <SidebarRow depth={1} icon={<Server />}>eu-west-1</SidebarRow>
        <SidebarRow icon={<Folder />}>Staging</SidebarRow>
        <SidebarRow icon={<KeyRound />}>Secrets</SidebarRow>
      </SidebarSection>
      <div className="mt-auto border-t border-lg-hairline pt-2">
        <Identity initials="AL" name="Ava Lindqvist" meta="Release manager" />
      </div>
    </div>
  );

  const mobileNav = (
    <Toolbar aria-label="Primary" className="gap-1 p-1.5">
      {nav.map((n) => (
        <IconButton key={n.v} size="sm" label={n.label} icon={n.icon} onClick={() => go(n.v)} className={view === n.v ? "lg-raised" : undefined} aria-current={view === n.v ? "page" : undefined} />
      ))}
      <ThemeButton theme={t.theme} toggle={t.toggle} />
    </Toolbar>
  );

  return (
    <AppShell railPlacement="inset" rail={rail} sidebar={sidebar} mobileNav={mobileNav}>
      {view === "overview" ? <Overview theme={t.theme} toggle={t.toggle} /> : null}
      {view === "pipelines" ? <Pipelines theme={t.theme} toggle={t.toggle} /> : null}
      {view === "config" ? <Config mode={t.mode} setMode={t.setMode} theme={t.theme} toggle={t.toggle} /> : null}
    </AppShell>
  );
}

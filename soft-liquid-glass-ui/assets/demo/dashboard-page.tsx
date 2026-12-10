/**
 * App console example (variant "lumen"). Place at app/page.tsx.
 * Rail tray inside the window, sidebar pane, near-opaque main pane with white plates. All names and data are invented.
 */
import {
  Activity, BarChart3, ChevronDown, Clock3, FileText, Folder, Gauge, Inbox, LayoutGrid, LineChart,
  Plus, RefreshCcw, Search, Settings, Workflow, Zap, Box, History, ChevronsUpDown,
} from "lucide-react";
import {
  AppShell, ApprovalCard, PageHeader, Toolbar, Button, Chip, CountUp, DotHistogram, IconButton, Identity, Rail, RailItem,
  SearchField, SegmentedControl, SidebarRow, SidebarSection, StatCard, WorkflowRow,
} from "@/components/glass";

// 72 twenty-minute buckets (fictional): small early bump, big late-morning peak, "now" at 11:00 (bucket 33).
const runs = Array.from({ length: 72 }, (_, i) => {
  const early = 0.3 * Math.exp(-Math.pow((i - 6) / 2.6, 2)); // overnight batch ~02:00
  const peak = 0.92 * Math.exp(-Math.pow((i - 28) / 5.2, 2)); // morning peak ~09:20
  const midday = 0.38 * Math.exp(-Math.pow((i - 39) / 3.2, 2)); // lunchtime retries ~13:00
  const tail = 0.16 * Math.exp(-Math.pow((i - 52) / 6, 2));
  return Math.min(1, 0.05 + early + peak + midday + tail);
});

export function OverviewScreen() {
  const rail = (
    <Rail
      aria-label="Workspace"
      footer={<Settings aria-hidden="true" className="size-[18px] text-white/80" />}
    >
      <RailItem active label="Home" icon={<Gauge />} />
      <RailItem label="Automations" icon={<Workflow />} />
      <RailItem label="Reviews" icon={<Inbox />} />
      <RailItem label="Activity" icon={<Activity />} />
      <RailItem label="Reports" icon={<BarChart3 />} />
      <RailItem label="Packages" icon={<Box />} />
      <RailItem label="Triggers" icon={<Zap />} />
    </Rail>
  );

  const sidebar = (
    <div className="flex h-full flex-col gap-2">
      <button type="button" className="flex items-center justify-between rounded-row px-1 py-1 text-left">
        <Identity square initials="N" name="Northwind" meta="Automation hub" />
        <ChevronsUpDown aria-hidden="true" className="size-4 text-lg-muted" />
      </button>
      <SearchField label="Search" placeholder="Search" icon={<Search />} kbd="⌘K" />
      <nav aria-label="Sections" className="mt-1 flex flex-col gap-0.5">
        <SidebarRow active icon={<LayoutGrid />}>Home</SidebarRow>
        <SidebarRow icon={<Workflow />}>Automations</SidebarRow>
        <SidebarRow icon={<Inbox />} count={3}>Reviews</SidebarRow>
        <SidebarRow icon={<History />}>Activity log</SidebarRow>
      </nav>
      <SidebarSection label="Right now">
        <SidebarRow dot="var(--lg-accent)" count={12}>Running</SidebarRow>
        <SidebarRow dot="#b9bcc2" count={4}>Queued</SidebarRow>
        <SidebarRow dot="#e0675a" count={1}>Failed today</SidebarRow>
      </SidebarSection>
      <SidebarSection label="Collections" action={<Plus aria-hidden="true" className="size-3.5 text-lg-muted" />}>
        <SidebarRow icon={<Folder />}>Finance</SidebarRow>
        <SidebarRow depth={1} icon={<FileText />}>Month-end close</SidebarRow>
        <SidebarRow depth={1} icon={<FileText />}>Vendor payments</SidebarRow>
        <SidebarRow icon={<Folder />}>People ops</SidebarRow>
      </SidebarSection>
      <div className="mt-auto border-t border-lg-hairline pt-2">
        <Identity initials="SP" name="Sam Patel" meta="Operations" />
      </div>
    </div>
  );

  return (
    <AppShell
      railPlacement="inset"
      rail={rail}
      sidebar={sidebar}
      mobileNav={
        <Toolbar aria-label="Primary" className="gap-1 p-1.5">
          <IconButton size="sm" label="Home" icon={<Gauge />} thick className="lg-raised" />
          <IconButton size="sm" label="Automations" icon={<Workflow />} />
          <IconButton size="sm" label="Reviews" icon={<Inbox />} />
          <IconButton size="sm" label="Settings" icon={<Settings />} />
        </Toolbar>
      }
    >
      <PageHeader
        eyebrow="Workspace / Home"
        title="Home"
        subtitle="Thursday, 12 March · 11:14"
        actions={
          <>
            <SegmentedControl label="Range" look="chips" options={["24h", "7d", "30d"]} />
            <IconButton size="sm" label="Refresh" icon={<RefreshCcw />} />
            <Button variant="black" size="sm" icon={<Plus />}>New automation</Button>
          </>
        }
      />

      <StatCard
        className="mt-4"
        label="Jobs today"
        value={<CountUp value={312} />}
        delta="+ 26.4%"
        deltaNote="vs. a week ago"
        legend={
          <>
            <Chip tone="legend" size="sm" dot="var(--lg-dot)">Jobs</Chip>
            <Chip tone="legend" size="sm" dot="#b9bcc2">Scheduled</Chip>
            <Chip tone="legend" size="sm" dot="#e0675a">Failed</Chip>
            <Chip tone="legend" size="sm" dot="var(--lg-accent)">Retries</Chip>
          </>
        }
        tools={
          <>
            <div className="lg-glass flex items-center gap-0.5 rounded-pill p-0.5">
              <span className="lg-raised grid size-6 place-items-center rounded-pill"><BarChart3 aria-hidden="true" className="size-3.5" /></span>
              <span className="grid size-6 place-items-center text-lg-muted"><LineChart aria-hidden="true" className="size-3.5" /></span>
              <span className="grid size-6 place-items-center text-lg-muted"><Clock3 aria-hidden="true" className="size-3.5" /></span>
            </div>
            <Button variant="glass" size="xs">View logs <ChevronDown aria-hidden="true" className="size-3" /></Button>
          </>
        }
        stats={[["Success rate", "98.4%"], ["Median run", "4.1 s"], ["Peak", "09:20"]]}
      >
        <DotHistogram
          className="h-auto w-full"
          values={runs}
          rows={18}
          now={33}
          nowLabel="NOW 11:14"
          axis={["00", "04", "08", "12", "16", "20", "24"]}
          summary="Jobs per 20 minutes today: a small overnight bump around 02:00, a peak near 09:20 and a smaller midday rise; 312 jobs so far."
        />
        <div className="mt-3 flex flex-wrap items-center gap-3 rounded-[12px] bg-lg-tile px-3 py-2">
          <span aria-hidden="true" className="grid size-6 place-items-center rounded-[7px] bg-lg-chip-dark text-lg-chip-dark-ink"><Zap className="size-3.5" /></span>
          <p className="min-w-0 basis-[calc(100%-2.5rem)] text-[11.5px] text-lg-body sm:flex-1 sm:basis-0">
            <b className="font-medium">Invoice sync is 2.4× slower since 09:50.</b>{" "}
            <span className="text-lg-muted">42 jobs are queued behind it.</span>
          </p>
          <Button variant="black" size="xs">Throttle sync</Button>
          <Button variant="glass" size="xs">Inspect</Button>
        </div>
      </StatCard>

      <div className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <section className="lg-card p-4">
          <header className="flex items-center justify-between">
            <h3 className="text-[13px] font-medium text-lg-ink">Automations</h3>
            <Button variant="glass" size="xs">All <ChevronDown aria-hidden="true" className="size-3" /></Button>
          </header>
          <div className="mt-2 flex gap-4 text-[11.5px]">
            <span className="border-b border-lg-ink pb-1 text-lg-ink">Active 7</span>
            <span className="text-lg-muted">Paused 2</span>
            <span className="text-lg-muted">Drafts 3</span>
          </div>
          <ul className="mt-1 divide-y divide-lg-hairline">
            <WorkflowRow icon={<FileText />} name="Invoice sync" meta="Finance · every 10 min" bars={[0.4, 0.6, 0.5, 0.8, 1, 0.9, 0.7, 0.95, 0.6, 0.5, 0.7, 0.8]} status="Lagging" statusTone="dark" />
            <WorkflowRow icon={<Activity />} name="Employee onboarding" meta="People ops · on trigger" bars={[0.3, 0.4, 0.2, 0.5, 0.4, 0.6, 0.3, 0.5, 0.4, 0.3, 0.6, 0.5]} status="On track" />
            <WorkflowRow icon={<Workflow />} name="Nightly backup check" meta="Platform · 02:00" bars={[0.5, 0.5, 0.6, 0.5, 0.4, 0.5, 0.6, 0.5, 0.5, 0.6, 0.5, 0.4]} status="On track" />
            <WorkflowRow icon={<Inbox />} name="Vendor onboarding" meta="Finance · on trigger" bars={[0.2, 0.3, 0.6, 0.4, 0.3, 0.2, 0.5, 0.7, 0.4, 0.3, 0.2, 0.4]} status="Needs review" />
          </ul>
        </section>
        <section className="lg-card p-4">
          <header className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-[13px] font-medium text-lg-ink">
              Awaiting review <Chip tone="accent" size="sm">3</Chip>
            </h3>
            <Button variant="glass" size="xs">View all <ChevronDown aria-hidden="true" className="size-3" /></Button>
          </header>
          <div className="mt-3 flex flex-col gap-2.5">
            <ApprovalCard selected meta="Access · 2 min ago" title="Admin access for J. Ortiz" description="Requested by IT · expires in 4 h" />
            <ApprovalCard meta="Payments · 18 min ago" title="Release vendor batch #2291" description="12 payments · $48,210" />
            <ApprovalCard meta="Data · 1 h ago" title="Delete 3 stale exports" />
          </div>
        </section>
      </div>
    </AppShell>
  );
}

export default function DashboardPage() {
  return (
    <div data-variant="lumen">
      <OverviewScreen />
    </div>
  );
}

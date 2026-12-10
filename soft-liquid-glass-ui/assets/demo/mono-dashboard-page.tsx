/**
 * Gray dashboard example (variant "mono"): mid-gray studio, rail in a glass tray OUTSIDE the window,
 * sidebar pane with traffic lights + identity + sections + a file tree, main glass pane with an inline KPI
 * on a glass card, a dashed link action, tabs + search + an empty state. All names and data are invented.
 */
import {
  ArrowRight, Asterisk, Box, Folder, FolderOpen, Globe, History, Home, Library, ListTree,
  PanelLeft, Plus, Search, Settings, Share2, Sparkles, Server, UsersRound, Archive, CircleDot, Bell,
} from "lucide-react";
import {
  AppShell, Button, Identity, PageHeader, Rail, RailItem, SearchField, SidebarRow, SidebarSection, StatCard,
} from "@/components/glass";

export default function MonoDashboardPage() {
  const rail = (
    <Rail aria-label="Workspace" logo={<Asterisk />} footer={<Settings aria-hidden="true" className="size-[18px] text-white/85" />}>
      <RailItem active label="Home" icon={<Home />} />
      <RailItem label="Explore" icon={<Globe />} />
      <RailItem label="Assistant" icon={<Sparkles />} />
      <RailItem label="Share" icon={<Share2 />} />
      <RailItem label="Storage" icon={<Server />} />
      <RailItem label="Packages" icon={<Box />} />
    </Rail>
  );

  const sidebar = (
    <div className="flex h-full flex-col">
      <Identity initials="AR" name="Alex Rivera" meta="alex@northwind.co" />
      <SidebarSection label="Spaces" className="mt-3">
        <SidebarRow active icon={<ListTree />} count={0}>Home</SidebarRow>
        <SidebarRow icon={<Library />}>Collections</SidebarRow>
        <SidebarRow icon={<UsersRound />}>Shared with me</SidebarRow>
      </SidebarSection>
      <SidebarSection label="Inbox">
        <SidebarRow icon={<CircleDot />} count={3}>Assigned</SidebarRow>
        <SidebarRow icon={<Bell />} count={2}>Mentions</SidebarRow>
        <SidebarRow icon={<UsersRound />}>Sign-offs</SidebarRow>
      </SidebarSection>
      <hr className="my-2 border-lg-hairline" />
      <SidebarSection label="Recent">
        <SidebarRow icon={<History />}>Last opened</SidebarRow>
        <SidebarRow icon={<Archive />}>Archive</SidebarRow>
      </SidebarSection>
      <div className="mt-auto pt-6">
        <SidebarSection label="Files" action={<Plus aria-hidden="true" className="size-4 text-lg-ink" />}>
          <SearchField label="Search files" placeholder="Search" icon={<Search />} className="mb-2" />
          <div className="lg-card flex flex-col gap-0.5 p-1.5">
            <SidebarRow icon={<FolderOpen />} count={12}>Design system</SidebarRow>
            <SidebarRow depth={1} icon={<FolderOpen />} count={2}>Brand refresh</SidebarRow>
            <SidebarRow depth={2} icon={<Folder />} count={4}>Icon set</SidebarRow>
            <SidebarRow depth={2} icon={<Folder />} count={3}>Type scale</SidebarRow>
            <SidebarRow depth={1} active icon={<Folder />} count={4}>Research</SidebarRow>
            <SidebarRow icon={<Folder />} count={5}>Vendor contracts</SidebarRow>
          </div>
        </SidebarSection>
      </div>
    </div>
  );

  return (
    <div data-variant="mono">
      <AppShell
        railPlacement="outside"
        rail={rail}
        sidebar={sidebar}
        windowTools={<PanelLeft aria-hidden="true" className="size-4 text-lg-ink/70" />}
      >
        <PageHeader title="Home" subtitle="Everything your team ran this week" />

        <div className="mt-12 grid gap-4 md:max-w-xl">
          <StatCard layout="inline" label="Automations run" value="286" delta="↑ 162%" />
          <Button variant="dashed" size="lg" className="h-14 justify-start px-4 text-[18px]">
            View insights <ArrowRight aria-hidden="true" className="size-4" />
          </Button>
        </div>

        <h2 className="mt-12 text-[30px] font-normal text-lg-ink">Activity</h2>
        <div className="mt-3 flex gap-6 border-b border-white/25 text-[15px]">
          <span className="border-b-2 border-lg-ink pb-2 text-lg-ink">Runs</span>
          <span className="text-lg-muted">Access</span>
          <span className="text-lg-muted">Logs</span>
        </div>
        <SearchField label="Search activity" placeholder="Search" icon={<Search />} className="mt-4 max-w-md" />
        <div className="lg-card mt-4 grid min-h-64 place-items-center text-center text-[14px] text-lg-muted">
          <p>When an automation runs, it will show up here<br />with its status and duration.</p>
        </div>
      </AppShell>
    </div>
  );
}


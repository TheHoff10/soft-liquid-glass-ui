import * as React from "react";
import { cn } from "@/lib/utils";
import { TrafficLights } from "./TrafficLights";

/**
 * Window shell for both compositions.
 *
 *   railPlacement="inset"   (lumen):   studio > window[ traffic lights / [rail tray | sidebar pane | main pane] ]
 *   railPlacement="outside" (mono):    studio > [rail tray] gap [window[ sidebar pane (traffic lights inside) | main pane ]]
 *
 * Every layer is its own surface with its own rim: tray, window bezel (~10px), panes. That stacked
 * thickness is the look; do not flatten panes into the window.
 */
export function AppShell({
  rail,
  sidebar,
  children,
  railPlacement = "inset",
  trafficLights = true,
  windowTools,
  mobileNav,
  className,
  windowClassName,
}: {
  rail?: React.ReactNode;
  sidebar?: React.ReactNode;
  children: React.ReactNode;
  railPlacement?: "inset" | "outside";
  trafficLights?: boolean;
  /** Top-right of the sidebar pane (sidebar toggle icon, mono). */
  windowTools?: React.ReactNode;
  /** Sidebar shows from lg, rail from md. Below md both hide; pass a <Toolbar> here and it floats at the bottom. */
  mobileNav?: React.ReactNode;
  className?: string;
  windowClassName?: string;
}) {
  const mobile = mobileNav ? (
    <div className="fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 md:hidden">{mobileNav}</div>
  ) : null;
  const lights = trafficLights ? <TrafficLights tone="gem" /> : null;

  if (railPlacement === "outside") {
    return (
      <div className={cn("lg-studio flex items-stretch gap-3 p-2 md:p-8", className)}>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-pill focus:bg-black focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        {rail ? <div className="hidden shrink-0 md:block">{rail}</div> : null}
        <div className={cn("lg-window grid flex-1 gap-3 p-2.5 lg:grid-cols-[17rem_minmax(0,1fr)]", windowClassName)}>
          {sidebar ? (
            <aside className="lg-pane hidden min-w-0 flex-col p-3 lg:flex">
              <div className="mb-3 flex items-center justify-between px-1 pt-1">
                {lights}
                {windowTools}
              </div>
              {sidebar}
            </aside>
          ) : null}
          <main id="main" tabIndex={-1} className="lg-main min-w-0 p-7 pb-24 md:pb-7">
            {children}
          </main>
        </div>
        {mobile}
      </div>
    );
  }

  return (
    <div className={cn("lg-studio p-2 md:p-8", className)}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-pill focus:bg-black focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div className={cn("lg-window mx-auto flex max-w-[1440px] flex-col p-2.5", windowClassName)}>
        {trafficLights ? <div className="flex h-6 items-center px-2.5">{lights}</div> : null}
        <div
          className={cn(
            "grid flex-1 gap-2.5",
            rail && sidebar && "md:grid-cols-[auto_minmax(0,1fr)] lg:grid-cols-[auto_15.5rem_minmax(0,1fr)]",
            rail && !sidebar && "md:grid-cols-[auto_minmax(0,1fr)]",
            !rail && sidebar && "lg:grid-cols-[15.5rem_minmax(0,1fr)]",
          )}
        >
          {rail ? <div className="hidden md:block">{rail}</div> : null}
          {sidebar ? <aside className="lg-pane hidden min-w-0 flex-col p-2.5 lg:flex">{sidebar}</aside> : null}
          <main id="main" tabIndex={-1} className="lg-main min-w-0 p-5 pb-24 md:pb-5">
            {children}
          </main>
        </div>
      </div>
      {mobile}
    </div>
  );
}

/**
 * Marketing product shot (marketing framing): the window floats on the studio sweep with a slight
 * 3D tilt and a soft contact shadow. Pass tilt={0} for a straight-on frame.
 */
export function ProductShot({
  children,
  tilt = 8,
  className,
}: {
  children: React.ReactNode;
  tilt?: number;
  className?: string;
}) {
  return (
    <div className={cn("lg-studio grid place-items-center overflow-hidden p-10 [perspective:2200px]", className)}>
      <div
        className="w-full max-w-[1280px] motion-safe:transition-transform motion-safe:duration-700"
        style={{ transform: `rotateX(${tilt * 0.6}deg) rotateY(${-tilt}deg) rotateZ(${tilt * 0.12}deg)`, transformStyle: "preserve-3d" }}
      >
        {children}
        <div aria-hidden="true" className="mx-auto mt-6 h-6 w-[80%] rounded-[50%] bg-black/25 blur-2xl" />
      </div>
    </div>
  );
}

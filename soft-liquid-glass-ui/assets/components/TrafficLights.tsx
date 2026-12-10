import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Gem-like macOS window buttons (mono: glossy, desaturated; lumen: small, flatter). Decorative: aria-hidden.
 */
export function TrafficLights({ tone = "gem", className }: { tone?: "gem" | "flat"; className?: string }) {
  const colors = tone === "gem" ? ["#d98a9a", "#e2c07a", "#8fd0b4"] : ["#ff5f57", "#febc2e", "#28c840"];
  return (
    <div aria-hidden="true" className={cn("flex items-center gap-[7px]", className)}>
      {colors.map((c) => (
        <span
          key={c}
          className={tone === "gem" ? "lg-sphere size-[13px]" : "size-[10px] rounded-full"}
          style={tone === "gem" ? ({ ["--lg-sphere" as string]: c } as React.CSSProperties) : { background: c }}
        />
      ))}
    </div>
  );
}

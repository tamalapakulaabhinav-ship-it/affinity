import { Signal, SignalHigh, SignalLow, type LucideIcon } from "lucide-react";

import type { CrowdLevel } from "@/lib/api/schemas";
import { cn } from "@/lib/utils";

const LEVELS: Record<CrowdLevel, { label: string; icon: LucideIcon; className: string }> = {
  low: { label: "Low crowd", icon: SignalLow, className: "border-crowd-low/30 bg-crowd-low/10 text-crowd-low" },
  medium: { label: "Medium crowd", icon: SignalHigh, className: "border-crowd-medium/30 bg-crowd-medium/10 text-crowd-medium" },
  high: { label: "High crowd", icon: Signal, className: "border-crowd-high/30 bg-crowd-high/10 text-crowd-high" },
};

export function CrowdBadge({ level, className }: { level: CrowdLevel; className?: string }) {
  const config = LEVELS[level];
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold",
        config.className,
        className,
      )}
    >
      <config.icon className="size-3.5" aria-hidden="true" />
      {config.label}
    </span>
  );
}

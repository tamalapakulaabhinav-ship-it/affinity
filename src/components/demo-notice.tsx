import { Info } from "lucide-react";
import type { ReactNode } from "react";

/** Marks a section as built on demonstration data. */
export function DemoNotice({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-start gap-2 rounded-lg border border-notice-foreground/20 bg-notice px-3 py-2 text-sm text-notice-foreground">
      <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <span>
        <strong className="font-semibold">Demonstration data.</strong> {children}
      </span>
    </p>
  );
}

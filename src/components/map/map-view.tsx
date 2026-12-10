import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

import { cn } from "@/lib/utils";

import type { MapViewProps } from "./types";

const LeafletMap = lazy(() => import("./leaflet-map"));

function MapPlaceholder() {
  return (
    <div className="flex size-full items-center justify-center bg-muted text-sm text-muted-foreground">
      Loading map…
    </div>
  );
}

export function MapView({ className, ...props }: MapViewProps) {
  return (
    <div
      className={cn(
        "relative isolate h-72 overflow-hidden rounded-xl border border-border bg-muted",
        className,
      )}
    >
      <ClientOnly fallback={<MapPlaceholder />}>
        <Suspense fallback={<MapPlaceholder />}>
          <LeafletMap {...props} />
        </Suspense>
      </ClientOnly>
    </div>
  );
}

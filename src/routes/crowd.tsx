import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, CircleAlert, Clock, Footprints } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { CrowdBadge } from "@/components/crowd-badge";
import { DemoNotice } from "@/components/demo-notice";
import { MapView } from "@/components/map/map-view";
import { PageHeader } from "@/components/page-header";
import { RouteError, RouteNotFound, RoutePending } from "@/components/route-states";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getCrowdSnapshot, getWalkingRoute } from "@/lib/api/crowd";
import type { GhatCrowd } from "@/lib/api/schemas";
import {
  formatAgo,
  formatDistance,
  isFresh,
  minutesBetween,
  recommendAlternatives,
  STALE_AFTER_MINUTES,
} from "@/lib/crowd-logic";
import { MAP_CENTER } from "@/lib/demo/places";

export const Route = createFileRoute("/crowd")({
  validateSearch: z.object({ ghat: z.string().optional() }),
  loader: () => getCrowdSnapshot(),
  head: () => ({
    meta: [
      { title: "Crowd assistance — Pushkaralu 360" },
      { name: "description", content: "See low, medium and high crowd levels at the Godavari ghats, when they were updated, and walking routes to calmer ghats." },
      { property: "og:title", content: "Crowd assistance — Pushkaralu 360" },
      { property: "og:description", content: "Crowd levels, calmer alternative ghats and walking routes for Godavari Pushkaralu." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  errorComponent: RouteError,
  pendingComponent: RoutePending,
  notFoundComponent: RouteNotFound,
  component: CrowdPage,
});

function ReadingMeta({ ghat, fetchedAt }: { ghat: GhatCrowd; fetchedAt: string }) {
  const fresh = isFresh(ghat, fetchedAt);
  return (
    <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
      <span className="inline-flex items-center gap-1">
        <Clock className="size-3.5" aria-hidden="true" />
        Updated {formatAgo(minutesBetween(ghat.updatedAt, fetchedAt))}
      </span>
      {ghat.verified ? (
        <span className="inline-flex items-center gap-1 text-crowd-low">
          <BadgeCheck className="size-3.5" aria-hidden="true" />
          Verified
        </span>
      ) : (
        <span className="inline-flex items-center gap-1 text-crowd-medium">
          <CircleAlert className="size-3.5" aria-hidden="true" />
          Not verified
        </span>
      )}
      {fresh ? null : <span className="font-medium text-crowd-high">Out of date</span>}
    </span>
  );
}

function CrowdPage() {
  const snapshot = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [chosenTarget, setChosenTarget] = useState<string | null>(null);

  const current = snapshot.ghats.find((ghat) => ghat.ghatId === search.ghat) ?? null;
  const alternatives = current
    ? recommendAlternatives(current, snapshot.ghats, snapshot.fetchedAt)
    : [];
  const target =
    alternatives.find((ghat) => ghat.ghatId === chosenTarget) ?? alternatives[0] ?? null;

  const route = useQuery({
    queryKey: ["walking-route", current?.ghatId ?? null, target?.ghatId ?? null],
    queryFn: () => {
      if (!current || !target) throw new Error("No route to load");
      return getWalkingRoute(current, target);
    },
    enabled: current !== null && target !== null,
  });
  const routeData = current && target ? route.data : undefined;

  return (
    <>
      <PageHeader
        eyebrow="Smart crowd assistance"
        title="Choose a calmer ghat"
        description="See how crowded each ghat is, when that was last updated, and how to walk to a quieter one."
      >
        {snapshot.isDemo ? (
          <DemoNotice>These are sample readings, not a live government or crowd feed.</DemoNotice>
        ) : null}
      </PageHeader>

      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-6 lg:grid-cols-2">
        <section aria-labelledby="levels-heading" className="rounded-xl border border-border bg-card p-4 shadow-card md:p-6">
          <h2 id="levels-heading" className="text-lg font-semibold">
            Crowd levels by ghat
          </h2>
          <ul className="mt-3 divide-y divide-border">
            {snapshot.ghats.map((ghat) => (
              <li key={ghat.ghatId} data-testid={`ghat-${ghat.ghatId}`} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
                <span className="min-w-0">
                  <span className="block truncate font-medium">{ghat.name}</span>
                  <ReadingMeta ghat={ghat} fetchedAt={snapshot.fetchedAt} />
                </span>
                <CrowdBadge level={ghat.level} />
              </li>
            ))}
          </ul>
        </section>

        <div className="grid content-start gap-4">
          <section aria-labelledby="alt-heading" className="rounded-xl border border-border bg-card p-4 shadow-card md:p-6">
            <h2 id="alt-heading" className="text-lg font-semibold">
              Recommended alternatives
            </h2>
            <label htmlFor="current-ghat" className="mt-3 block text-sm font-medium">
              Which ghat are you at or going to?
            </label>
            <Select
              value={current?.ghatId ?? ""}
              onValueChange={(value) => {
                setChosenTarget(null);
                void navigate({ to: ".", search: { ghat: value } });
              }}
            >
              <SelectTrigger id="current-ghat" className="mt-1.5 h-11 w-full">
                <SelectValue placeholder="Select a ghat" />
              </SelectTrigger>
              <SelectContent>
                {snapshot.ghats.map((ghat) => (
                  <SelectItem key={ghat.ghatId} value={ghat.ghatId}>
                    {ghat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {current === null ? (
              <p className="mt-3 text-sm text-muted-foreground">
                Select a ghat to see calmer options nearby.
              </p>
            ) : alternatives.length === 0 ? (
              <p className="mt-3 text-sm" data-testid="no-alternatives">
                {current.level === "low"
                  ? `${current.name} is not crowded right now. No need to move.`
                  : "No calmer ghat has verified, recent data right now. Ask at a help desk."}
              </p>
            ) : (
              <ul className="mt-3 grid gap-2" data-testid="alternatives">
                {alternatives.map((ghat) => (
                  <li key={ghat.ghatId}>
                    <button
                      type="button"
                      aria-pressed={target?.ghatId === ghat.ghatId}
                      onClick={() => setChosenTarget(ghat.ghatId)}
                      className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-border p-3 text-left hover:bg-accent aria-pressed:border-primary aria-pressed:bg-primary-soft"
                    >
                      <span className="min-w-0">
                        <span className="block truncate font-semibold">{ghat.name}</span>
                        <ReadingMeta ghat={ghat} fetchedAt={snapshot.fetchedAt} />
                      </span>
                      <CrowdBadge level={ghat.level} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-3 text-xs text-muted-foreground">
              Only ghats with verified readings from the last {STALE_AFTER_MINUTES} minutes are
              recommended.
            </p>
          </section>

          <section aria-labelledby="route-heading" className="rounded-xl border border-border bg-card p-4 shadow-card md:p-6">
            <h2 id="route-heading" className="flex items-center gap-2 text-lg font-semibold">
              <Footprints className="size-5 text-teal" aria-hidden="true" />
              Walking route
            </h2>
            {routeData && current && target ? (
              <div data-testid="walking-route">
                <p className="mt-2 font-medium">
                  {current.name} to {target.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  About {formatDistance(routeData.distanceMeters)} · {routeData.minutes} min on foot
                </p>
                <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm">
                  {routeData.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                {routeData.isDemo ? (
                  <p className="mt-3 text-xs text-notice-foreground">
                    Sample route for demonstration. Follow signboards and volunteers on the ground.
                  </p>
                ) : null}
              </div>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground" aria-live="polite">
                {route.isLoading
                  ? "Loading the walking route…"
                  : route.isError
                  ? "The route could not be loaded. Ask a volunteer for directions."
                  : "A route appears here when an alternative ghat is recommended."}
              </p>
            )}
            <MapView
              className="mt-3 h-72"
              markers={snapshot.ghats.map((ghat) => ({
                id: ghat.ghatId,
                lat: ghat.lat,
                lng: ghat.lng,
                label: ghat.name,
                detail: `${ghat.level} crowd`,
                tone: ghat.level,
              }))}
              route={routeData?.path ?? null}
              center={MAP_CENTER}
              zoom={14}
              selectedId={target?.ghatId ?? null}
              onSelect={null}
              label="Map of ghats and the walking route"
            />
          </section>
        </div>
      </div>
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Clock, MapPin, Navigation } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { DemoNotice } from "@/components/demo-notice";
import { MapView } from "@/components/map/map-view";
import { PageHeader } from "@/components/page-header";
import { RouteError, RouteNotFound, RoutePending } from "@/components/route-states";
import { getServices } from "@/lib/api/services";
import { serviceCategorySchema, type ServiceCategory } from "@/lib/api/schemas";
import { CATEGORY_LABELS, MAP_CENTER } from "@/lib/demo/places";

export const Route = createFileRoute("/services")({
  validateSearch: z.object({ category: z.string().optional() }),
  loader: () => getServices(),
  head: () => ({
    meta: [
      { title: "Nearby services — Pushkaralu 360" },
      { name: "description", content: "Map of free food centres, accommodation, hospitals, help desks, hotels, temples and stations near the Godavari ghats." },
      { property: "og:title", content: "Nearby services — Pushkaralu 360" },
      { property: "og:description", content: "Find food, shelter, medical help and transport near the Godavari Pushkaralu ghats." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  errorComponent: RouteError,
  pendingComponent: RoutePending,
  notFoundComponent: RouteNotFound,
  component: ServicesPage,
});

const CHIP =
  "shrink-0 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground";

function ServicesPage() {
  const { places, isDemo } = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const parsed = serviceCategorySchema.safeParse(search.category);
  const active: ServiceCategory | null = parsed.success ? parsed.data : null;
  const visible = active ? places.filter((place) => place.category === active) : places;

  function choose(category: ServiceCategory | null) {
    setSelectedId(null);
    void navigate({ to: ".", search: category ? { category } : {} });
  }

  return (
    <>
      <PageHeader
        eyebrow="Nearby services"
        title="Find help near the ghats"
        description="Choose a category to filter the map and the list."
      />
      <div className="mx-auto max-w-6xl px-4 py-6">
        <div role="group" aria-label="Filter by category" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 md:mx-0 md:flex-wrap md:px-0">
          <button type="button" className={CHIP} aria-pressed={active === null} onClick={() => choose(null)}>
            All
          </button>
          {serviceCategorySchema.options.map((category) => (
            <button key={category} type="button" className={CHIP} aria-pressed={active === category} onClick={() => choose(category)}>
              {CATEGORY_LABELS[category]}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="grid content-start gap-3 lg:sticky lg:top-20 lg:self-start">
            <MapView
              className="h-80 lg:h-[32rem]"
              markers={visible.map((place) => ({
                id: place.id,
                lat: place.lat,
                lng: place.lng,
                label: place.name,
                detail: CATEGORY_LABELS[place.category],
                tone: place.category,
              }))}
              route={null}
              center={MAP_CENTER}
              zoom={14}
              selectedId={selectedId}
              onSelect={setSelectedId}
              label="Map of nearby services"
            />
            {isDemo ? (
              <DemoNotice>Sample listings with approximate positions. Hotels are not real businesses.</DemoNotice>
            ) : null}
          </div>

          <div>
            <p className="text-sm text-muted-foreground" aria-live="polite">
              {visible.length} {visible.length === 1 ? "place" : "places"}
            </p>
            <ul className="mt-2 grid gap-2">
              {visible.map((place) => (
                <li
                  key={place.id}
                  className="rounded-xl border border-border bg-card p-4 shadow-card data-[selected=true]:border-primary"
                  data-selected={selectedId === place.id}
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-teal">
                    {CATEGORY_LABELS[place.category]}
                  </p>
                  <h2 className="mt-0.5 font-semibold">{place.name}</h2>
                  <p className="mt-1 flex items-start gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    {place.address}
                  </p>
                  {place.hours ? (
                    <p className="mt-1 flex items-start gap-1.5 text-sm text-muted-foreground">
                      <Clock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      {place.hours}
                    </p>
                  ) : null}
                  {place.note ? <p className="mt-1 text-sm">{place.note}</p> : null}
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedId(place.id)}
                      className="rounded-md border border-border px-3 py-2 text-sm font-medium hover:bg-accent"
                    >
                      Show on map
                    </button>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}&travelmode=walking`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                    >
                      <Navigation className="size-4" aria-hidden="true" />
                      Directions
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

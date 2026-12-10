import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bot, Users } from "lucide-react";

import { CrowdBadge } from "@/components/crowd-badge";
import { DemoNotice } from "@/components/demo-notice";
import { PageHeader } from "@/components/page-header";
import { RouteError, RouteNotFound } from "@/components/route-states";
import { Button } from "@/components/ui/button";
import { getCrowdSnapshot } from "@/lib/api/crowd";
import { serviceCategorySchema } from "@/lib/api/schemas";
import { formatAgo, minutesBetween } from "@/lib/crowd-logic";
import { CATEGORY_LABELS } from "@/lib/demo/places";
import { useFamily } from "@/lib/family-store";

export const Route = createFileRoute("/dashboard")({
  loader: () => getCrowdSnapshot(),
  head: () => ({
    meta: [
      { title: "Dashboard — Pushkaralu 360" },
      { name: "description", content: "Your family group, ghat crowd levels and nearby services at a glance." },
      { property: "og:title", content: "Dashboard — Pushkaralu 360" },
      { property: "og:description", content: "Your family group, ghat crowd levels and nearby services at a glance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: DashboardPage,
});

const CARD = "rounded-xl border border-border bg-card p-4 shadow-card md:p-6";

function DashboardPage() {
  const snapshot = Route.useLoaderData();
  const { group } = useFamily();
  const sharingCount = group?.members.filter((member) => member.sharing).length ?? 0;

  return (
    <>
      <PageHeader
        eyebrow="Dashboard"
        title="Your pilgrimage at a glance"
        description="Family, crowd levels and nearby help in one place."
      />
      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-6 lg:grid-cols-2">
        <section aria-labelledby="dash-family" className={CARD}>
          <h2 id="dash-family" className="flex items-center gap-2 text-lg font-semibold">
            <Users className="size-5 text-teal" aria-hidden="true" />
            Family group
          </h2>
          {group ? (
            <>
              <p className="mt-2 text-2xl font-bold">{group.name}</p>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg bg-muted p-3">
                  <dt className="text-muted-foreground">Members</dt>
                  <dd className="text-xl font-bold">{group.members.length}</dd>
                </div>
                <div className="rounded-lg bg-muted p-3">
                  <dt className="text-muted-foreground">Sharing location</dt>
                  <dd className="text-xl font-bold">{sharingCount}</dd>
                </div>
              </dl>
            </>
          ) : (
            <p className="mt-2 text-muted-foreground">
              You are not in a family group yet. Create one or join with an invitation code.
            </p>
          )}
          <Button asChild className="mt-4">
            <Link to="/family">
              {group ? "Open family page" : "Set up family group"}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </section>

        <section aria-labelledby="dash-crowd" className={CARD}>
          <h2 id="dash-crowd" className="text-lg font-semibold">
            Ghat crowd levels
          </h2>
          <ul className="mt-3 divide-y divide-border">
            {snapshot.ghats.slice(0, 5).map((ghat) => (
              <li key={ghat.ghatId} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2.5">
                <span className="min-w-0">
                  <span className="block truncate font-medium">{ghat.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    Updated {formatAgo(minutesBetween(ghat.updatedAt, snapshot.fetchedAt))}
                  </span>
                </span>
                <CrowdBadge level={ghat.level} />
              </li>
            ))}
          </ul>
          <div className="mt-3 grid gap-3">
            {snapshot.isDemo ? <DemoNotice>Sample readings, not a live crowd feed.</DemoNotice> : null}
            <Button asChild variant="outline" className="justify-self-start">
              <Link to="/crowd">
                Find a calmer ghat
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>

        <section aria-labelledby="dash-services" className={CARD}>
          <h2 id="dash-services" className="text-lg font-semibold">
            Nearby services
          </h2>
          <ul className="mt-3 grid grid-cols-2 gap-2">
            {serviceCategorySchema.options.map((category) => (
              <li key={category}>
                <Link
                  to="/services"
                  search={{ category }}
                  className="flex h-full items-center rounded-lg border border-border px-3 py-3 text-sm font-medium hover:border-primary hover:bg-primary-soft"
                >
                  {CATEGORY_LABELS[category]}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="dash-assistant" className={CARD}>
          <h2 id="dash-assistant" className="flex items-center gap-2 text-lg font-semibold">
            <Bot className="size-5 text-teal" aria-hidden="true" />
            Ask the assistant
          </h2>
          <p className="mt-2 text-muted-foreground">
            Questions about ghats, food, transport, accommodation or medical help, in Telugu,
            English or Hindi. You can type or speak.
          </p>
          <Button asChild className="mt-4">
            <Link to="/assistant">
              Start a conversation
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </section>
      </div>
    </>
  );
}

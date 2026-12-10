import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, ArrowRight, Bot, MapPinned, Phone, Users, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pushkaralu 360 — Pilgrim companion for Godavari Pushkaralu" },
      {
        name: "description",
        content:
          "Stay connected with family, ask questions in Telugu, English or Hindi, find nearby services and avoid crowded ghats at Godavari Pushkaralu.",
      },
      { property: "og:title", content: "Pushkaralu 360 — Pilgrim companion" },
      {
        property: "og:description",
        content:
          "Family connectivity, a multilingual assistant, nearby services and crowd guidance for Godavari Pushkaralu pilgrims.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HomePage,
});

type Module = {
  to: "/family" | "/assistant" | "/services" | "/crowd";
  title: string;
  description: string;
  points: string[];
  icon: LucideIcon;
};

const MODULES: Module[] = [
  {
    to: "/family",
    title: "Family connectivity",
    description: "Keep your group together in the crowd.",
    points: ["Create or join a family group", "QR and code invitations", "Location sharing with consent", "Missing-person reporting"],
    icon: Users,
  },
  {
    to: "/assistant",
    title: "Multilingual assistant",
    description: "Ask in Telugu, English or Hindi.",
    points: ["Type or speak your question", "Ghats, food and transport", "Accommodation and medical help"],
    icon: Bot,
  },
  {
    to: "/services",
    title: "Nearby services",
    description: "Find what you need on the map.",
    points: ["Free food and accommodation", "Hospitals and help desks", "Temples, hotels and stations"],
    icon: MapPinned,
  },
  {
    to: "/crowd",
    title: "Crowd assistance",
    description: "Choose a calmer ghat.",
    points: ["Low, medium and high crowd levels", "When each reading was updated", "Alternative ghats and walking routes"],
    icon: Activity,
  },
];

const EMERGENCY = [
  { number: "112", label: "Emergency" },
  { number: "108", label: "Ambulance" },
  { number: "100", label: "Police" },
];

function HomePage() {
  return (
    <>
      <section className="bg-hero text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/80">
            Godavari Pushkaralu · Andhra Pradesh
          </p>
          <h1 className="mt-3 max-w-2xl text-balance text-4xl font-extrabold tracking-tight md:text-5xl">
            A safer, simpler holy dip for every pilgrim family
          </h1>
          <p className="mt-4 max-w-xl text-lg text-primary-foreground/90">
            Stay connected with your family, get answers in your language, find nearby services and
            avoid crowded ghats.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="secondary" className="h-12 px-6 text-base">
              <Link to="/dashboard">
                Open my dashboard
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 border-primary-foreground/50 bg-transparent px-6 text-base text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <Link to="/assistant">Ask the assistant</Link>
            </Button>
          </div>
        </div>
      </section>

      <section aria-labelledby="emergency-heading" className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-3 px-4 py-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
          <h2 id="emergency-heading" className="flex items-center gap-2 text-sm font-semibold">
            <Phone className="size-4 text-destructive" aria-hidden="true" />
            Emergency numbers
          </h2>
          <ul className="grid grid-cols-3 gap-2 sm:flex sm:justify-end">
            {EMERGENCY.map((item) => (
              <li key={item.number}>
                <a
                  href={`tel:${item.number}`}
                  className="flex flex-col items-center rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-2 sm:flex-row sm:gap-2"
                >
                  <span className="text-lg font-bold text-destructive">{item.number}</span>
                  <span className="text-xs font-medium text-muted-foreground">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="modules-heading" className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <h2 id="modules-heading" className="text-2xl font-bold tracking-tight">
          Four ways Pushkaralu 360 helps
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {MODULES.map((module) => (
            <li key={module.to}>
              <Link
                to={module.to}
                className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 shadow-card transition-colors hover:border-primary"
              >
                <span className="flex size-12 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <module.icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{module.title}</h3>
                <p className="mt-1 text-muted-foreground">{module.description}</p>
                <ul className="mt-3 grid gap-1.5 text-sm">
                  {module.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Open
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="about-heading" className="mx-auto max-w-6xl px-4 pb-12">
        <div className="rounded-xl border border-notice-foreground/20 bg-notice p-5 text-notice-foreground">
          <h2 id="about-heading" className="font-semibold">
            About the information in this app
          </h2>
          <p className="mt-1 text-sm">
            Pushkaralu 360 is a demonstration. Service listings, map positions, family locations and
            crowd levels are sample data, not live government or crowd feeds. Always confirm at an
            official help desk.
          </p>
        </div>
      </section>
    </>
  );
}

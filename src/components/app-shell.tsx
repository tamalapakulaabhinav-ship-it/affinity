import { Link } from "@tanstack/react-router";
import {
  Activity,
  Bot,
  Home,
  LayoutDashboard,
  MapPinned,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";

type NavItem = {
  to: "/" | "/dashboard" | "/family" | "/assistant" | "/services" | "/crowd";
  label: string;
  icon: LucideIcon;
};

const NAV_ITEMS: NavItem[] = [
  { to: "/", label: "Home", icon: Home },
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/family", label: "Family", icon: Users },
  { to: "/assistant", label: "Assistant", icon: Bot },
  { to: "/services", label: "Services", icon: MapPinned },
  { to: "/crowd", label: "Crowd", icon: Activity },
];

const MOBILE_ITEMS = NAV_ITEMS.filter((item) => item.to !== "/");

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <div className="bg-notice px-4 py-1.5 text-center text-xs font-medium text-notice-foreground">
        Demonstration app with sample data. Not an official government service or live feed.
      </div>
      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-4 px-4">
          <Link to="/" className="flex min-w-0 items-center gap-2.5">
            <BrandMark className="size-9 shrink-0" />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-base font-bold tracking-tight text-foreground">
                Pushkaralu 360
              </span>
              <span className="block truncate text-[11px] font-medium text-muted-foreground">
                Godavari Pushkaralu pilgrim companion
              </span>
            </span>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                activeProps={{ className: "bg-primary-soft text-primary" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main id="main" className="flex-1 pb-20 md:pb-0">
        {children}
      </main>

      <footer className="hidden border-t border-border bg-card md:block">
        <div className="mx-auto max-w-6xl px-4 py-5 text-sm text-muted-foreground">
          Pushkaralu 360 is a demonstration. All listings, positions and crowd readings are sample
          data. In an emergency call 112.
        </div>
      </footer>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <ul className="grid grid-cols-5">
          {MOBILE_ITEMS.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium text-muted-foreground"
                activeProps={{ className: "text-primary [&>span:first-child]:bg-primary-soft" }}
              >
                <span className="rounded-full px-4 py-1">
                  <item.icon className="size-5" aria-hidden="true" />
                </span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

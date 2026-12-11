import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { describeApiError } from "@/lib/api/client";

export function RouteError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="mx-auto max-w-md px-4 py-16 text-center">
      <h1 className="text-xl font-semibold">This information could not be loaded</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {describeApiError(error, "Check your connection and try again.")} In an emergency call 112.
      </p>
      <Button
        className="mt-6"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        Try again
      </Button>
    </div>
  );
}

export function RoutePending() {
  return (
    <div role="status" className="mx-auto flex max-w-md flex-col items-center px-4 py-16 text-center">
      <Loader2 className="size-8 animate-spin text-primary" aria-hidden="true" />
      <p className="mt-4 font-medium">Loading…</p>
      <p className="mt-1 text-sm text-muted-foreground">
        This can take up to a minute if the server was resting.
      </p>
    </div>
  );
}

export function RouteNotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-16 text-center">
      <h1 className="text-xl font-semibold">Page not found</h1>
      <Button asChild className="mt-6">
        <Link to="/">Go home</Link>
      </Button>
    </div>
  );
}

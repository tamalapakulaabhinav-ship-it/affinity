import { ShieldCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ApiError, describeApiError } from "@/lib/api/client";
import type { LatLng } from "@/lib/api/schemas";
import { useFamily } from "@/lib/family-store";

function readPosition(): Promise<LatLng> {
  return new Promise((resolve, reject) => {
    if (!("geolocation" in navigator)) {
      reject(new Error("unsupported"));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => resolve({ lat: position.coords.latitude, lng: position.coords.longitude }),
      () => reject(new Error("denied")),
      { enableHighAccuracy: true, timeout: 15_000 },
    );
  });
}

export function LocationSharing({ sharing }: { sharing: boolean }) {
  const { setSharing } = useFamily();
  const [consentOpen, setConsentOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  async function startSharing() {
    setBusy(true);
    try {
      const location = await readPosition();
      await setSharing(true, location);
      toast.success("Your location is now shared with your family group");
    } catch (error) {
      toast.error(
        error instanceof ApiError
          ? describeApiError(error, "Your location could not be shared. Please try again.")
          : "Location permission was not given, so nothing is shared.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function stopSharing() {
    setBusy(true);
    try {
      await setSharing(false, null);
      toast.success("Location sharing stopped");
    } catch (error) {
      toast.error(describeApiError(error, "Could not stop sharing. Please try again."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-labelledby="sharing-heading" className="rounded-xl border border-border bg-card p-4 shadow-card md:p-6">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
        <div className="min-w-0">
          <h2 id="sharing-heading" className="flex items-center gap-2 text-lg font-semibold">
            <ShieldCheck className="size-5 shrink-0 text-teal" aria-hidden="true" />
            Share my location
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Off until you agree. Only your family group can see it, and you can stop at any time.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Label htmlFor="share-location" className="sr-only">
            Share my location with my family group
          </Label>
          <Switch
            id="share-location"
            checked={sharing}
            disabled={busy}
            onCheckedChange={(checked) => {
              if (checked) setConsentOpen(true);
              else void stopSharing();
            }}
          />
        </div>
      </div>
      <p className="mt-3 text-sm font-medium" aria-live="polite">
        {busy ? "Updating…" : sharing ? "Sharing is on." : "Sharing is off. Your family cannot see where you are."}
      </p>

      <AlertDialog open={consentOpen} onOpenChange={setConsentOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Share your GPS location?</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="grid gap-2 text-sm text-muted-foreground">
                <p>If you agree:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Members of your family group can see where you are on the map.</li>
                  <li>Nobody outside your group can see it.</li>
                  <li>You can switch sharing off at any time.</li>
                </ul>
                <p>Your phone will also ask for permission.</p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Not now</AlertDialogCancel>
            <AlertDialogAction onClick={() => void startSharing()}>I agree, share</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}

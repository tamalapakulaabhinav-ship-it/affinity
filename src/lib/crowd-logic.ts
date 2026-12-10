import type { CrowdLevel, GhatCrowd } from "@/lib/api/schemas";

/** A reading older than this is too old to base a recommendation on. */
export const STALE_AFTER_MINUTES = 30;

const LEVEL_RANK: Record<CrowdLevel, number> = { low: 0, medium: 1, high: 2 };

export function minutesBetween(earlierIso: string, laterIso: string): number {
  const diff = new Date(laterIso).getTime() - new Date(earlierIso).getTime();
  return Math.max(0, Math.round(diff / 60_000));
}

export function isFresh(reading: GhatCrowd, nowIso: string): boolean {
  return minutesBetween(reading.updatedAt, nowIso) <= STALE_AFTER_MINUTES;
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function distanceMeters(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6_371_000 * Math.asin(Math.sqrt(h));
}

/**
 * Alternative ghats to suggest instead of `current`.
 * Only readings that are verified, recent, and less crowded than the current
 * ghat qualify; the least crowded come first, then the nearest.
 */
export function recommendAlternatives(
  current: GhatCrowd,
  all: GhatCrowd[],
  nowIso: string,
): GhatCrowd[] {
  return all
    .filter(
      (ghat) =>
        ghat.ghatId !== current.ghatId &&
        ghat.verified &&
        isFresh(ghat, nowIso) &&
        LEVEL_RANK[ghat.level] < LEVEL_RANK[current.level],
    )
    .toSorted(
      (a, b) =>
        LEVEL_RANK[a.level] - LEVEL_RANK[b.level] ||
        distanceMeters(current, a) - distanceMeters(current, b),
    );
}

export function formatAgo(minutes: number): string {
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours} h ago` : `${hours} h ${rest} min ago`;
}

export function formatDistance(meters: number): string {
  return meters < 1000 ? `${Math.round(meters / 10) * 10} m` : `${(meters / 1000).toFixed(1)} km`;
}

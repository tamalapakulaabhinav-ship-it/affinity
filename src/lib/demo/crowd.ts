import type { CrowdLevel, CrowdSnapshot, GhatCrowd, WalkingRoute } from "@/lib/api/schemas";
import { distanceMeters } from "@/lib/crowd-logic";

import { DEMO_GHATS } from "./places";

/** DEMONSTRATION DATA: fixed sample readings, not a live crowd feed. */
type DemoReading = { level: CrowdLevel; verified: boolean; minutesAgo: number };

const DEMO_READINGS: Record<string, DemoReading> = {
  pushkar: { level: "high", verified: true, minutesAgo: 4 },
  kotilingala: { level: "high", verified: true, minutesAgo: 7 },
  markandeya: { level: "medium", verified: true, minutesAgo: 6 },
  gowthami: { level: "medium", verified: true, minutesAgo: 12 },
  saraswati: { level: "low", verified: true, minutesAgo: 9 },
  padmavathi: { level: "low", verified: false, minutesAgo: 15 },
  ttd: { level: "low", verified: true, minutesAgo: 48 },
};

export function buildDemoCrowdSnapshot(now: Date): CrowdSnapshot {
  const ghats: GhatCrowd[] = DEMO_GHATS.map((ghat) => {
    const reading = DEMO_READINGS[ghat.ghatId] ?? { level: "medium", verified: false, minutesAgo: 60 };
    return {
      ...ghat,
      level: reading.level,
      verified: reading.verified,
      source: reading.verified ? "Sample control-room entry" : "Sample volunteer report",
      updatedAt: new Date(now.getTime() - reading.minutesAgo * 60_000).toISOString(),
    };
  });
  return { fetchedAt: now.toISOString(), isDemo: true, ghats };
}

/** Sample route that follows the river-side road between two ghats. */
export function buildDemoWalkingRoute(from: GhatCrowd, to: GhatCrowd): WalkingRoute {
  const roadOffset = 0.0022;
  const path: [number, number][] = [
    [from.lat, from.lng],
    [from.lat, from.lng + roadOffset],
    [to.lat, to.lng + roadOffset],
    [to.lat, to.lng],
  ];
  let total = 0;
  for (let i = 1; i < path.length; i += 1) {
    const a = path[i - 1];
    const b = path[i];
    if (a && b) total += distanceMeters({ lat: a[0], lng: a[1] }, { lat: b[0], lng: b[1] });
  }
  const direction = to.lat >= from.lat ? "north" : "south";
  return {
    fromGhatId: from.ghatId,
    toGhatId: to.ghatId,
    distanceMeters: Math.round(total),
    minutes: Math.max(3, Math.round(total / 60)),
    steps: [
      `Leave ${from.name} by the main exit and walk away from the river to the bund road.`,
      `Turn ${direction} and follow the bund road, keeping to the pedestrian lane.`,
      `Turn towards the river at the signboard for ${to.name}.`,
      `Enter ${to.name} through the pilgrim entry gate.`,
    ],
    path,
    isDemo: true,
  };
}

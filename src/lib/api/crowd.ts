import { buildDemoCrowdSnapshot, buildDemoWalkingRoute } from "@/lib/demo/crowd";

import { apiFetch } from "./client";
import { isBackendConfigured } from "./config";
import { endpoints } from "./endpoints";
import {
  crowdSnapshotSchema,
  walkingRouteSchema,
  type CrowdSnapshot,
  type GhatCrowd,
  type WalkingRoute,
} from "./schemas";

export async function getCrowdSnapshot(): Promise<CrowdSnapshot> {
  if (isBackendConfigured()) return apiFetch(endpoints.crowd, crowdSnapshotSchema);
  return buildDemoCrowdSnapshot(new Date());
}

export async function getWalkingRoute(from: GhatCrowd, to: GhatCrowd): Promise<WalkingRoute> {
  if (isBackendConfigured()) {
    return apiFetch(endpoints.walkingRoute(from.ghatId, to.ghatId), walkingRouteSchema);
  }
  return buildDemoWalkingRoute(from, to);
}

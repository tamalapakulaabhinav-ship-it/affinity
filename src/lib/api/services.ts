import { DEMO_SERVICES } from "@/lib/demo/places";

import { apiFetch } from "./client";
import { isBackendConfigured } from "./config";
import { endpoints } from "./endpoints";
import { servicesResponseSchema, type ServicesResponse } from "./schemas";

export async function getServices(): Promise<ServicesResponse> {
  if (isBackendConfigured()) return apiFetch(endpoints.services, servicesResponseSchema);
  return { isDemo: true, places: DEMO_SERVICES };
}

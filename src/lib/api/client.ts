import type { z } from "zod";

import { getApiBaseUrl } from "./config";

export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

type ApiRequest = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
};

/**
 * Single entry point for calls to the Flask backend. No API keys are sent from
 * the browser: the Flask server holds every third-party credential.
 */
export async function apiFetch<T>(
  path: string,
  schema: z.ZodType<T>,
  request: ApiRequest = {},
): Promise<T> {
  const hasBody = request.body !== undefined;
  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    method: request.method ?? "GET",
    headers: {
      Accept: "application/json",
      ...(hasBody ? { "Content-Type": "application/json" } : {}),
    },
    ...(hasBody ? { body: JSON.stringify(request.body) } : {}),
  });

  if (!response.ok) {
    throw new ApiError(`Request to ${path} failed`, response.status);
  }

  const payload: unknown = await response.json();
  return schema.parse(payload);
}

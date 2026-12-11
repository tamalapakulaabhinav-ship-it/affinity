import type { z } from "zod";

import { getApiBaseUrl } from "./config";

export type ApiErrorKind = "network" | "timeout" | "http" | "invalid";

export class ApiError extends Error {
  readonly status: number;
  readonly kind: ApiErrorKind;

  constructor(message: string, status: number, kind: ApiErrorKind = "http") {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.kind = kind;
  }
}

/** Long enough for a sleeping host to wake up before the request is given up. */
export const REQUEST_TIMEOUT_MS = 60_000;

type ApiRequest = {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  body?: unknown;
};

/**
 * Single entry point for calls to the external backend. No API keys are sent from
 * the browser: the backend holds every third-party credential.
 * Every failure is thrown as an ApiError so pages can show a clear message.
 */
export async function apiFetch<T>(
  path: string,
  schema: z.ZodType<T>,
  request: ApiRequest = {},
): Promise<T> {
  const hasBody = request.body !== undefined;
  let response: Response;
  try {
    response = await fetch(`${getApiBaseUrl()}${path}`, {
      method: request.method ?? "GET",
      headers: {
        Accept: "application/json",
        ...(hasBody ? { "Content-Type": "application/json" } : {}),
      },
      ...(hasBody ? { body: JSON.stringify(request.body) } : {}),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    throw new ApiError(
      `Request to ${path} ${timedOut ? "timed out" : "could not reach the server"}`,
      0,
      timedOut ? "timeout" : "network",
    );
  }

  if (!response.ok) {
    throw new ApiError(`Request to ${path} failed`, response.status);
  }

  const payload: unknown = await response.json().catch(() => undefined);
  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    throw new ApiError(`Response from ${path} was not in the expected form`, response.status, "invalid");
  }
  return parsed.data;
}

/** A short message for people using the app; never shows server details. */
export function describeApiError(error: unknown, fallback: string): string {
  if (!(error instanceof ApiError)) return fallback;
  if (error.kind === "timeout") return "The server took too long to answer. Please try again.";
  if (error.kind === "network") return "Could not reach the server. Check your connection and try again.";
  if (error.kind === "invalid") return "The server sent an answer the app could not read. Please try again later.";
  if (error.status === 404) return "That was not found. Check the details and try again.";
  if (error.status === 400 || error.status === 422) return "The server did not accept those details. Check them and try again.";
  if (error.status >= 500) return "The server has a problem right now. Please try again in a moment.";
  return fallback;
}

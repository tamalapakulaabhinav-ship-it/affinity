import { afterEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";

import { ApiError, apiFetch, describeApiError } from "@/lib/api/client";

const schema = z.object({ ok: z.boolean() });

async function failure(run: Promise<unknown>): Promise<unknown> {
  return run.then(
    () => null,
    (error: unknown) => error,
  );
}

afterEach(() => vi.unstubAllGlobals());

describe("apiFetch failures", () => {
  it("reports an unreachable server as a network error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    const error = await failure(apiFetch("/x", schema));
    expect(error).toBeInstanceOf(ApiError);
    expect(describeApiError(error, "fallback")).toMatch(/Could not reach the server/);
  });

  it("reports a server error status", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("oops", { status: 503 })));
    const error = await failure(apiFetch("/x", schema));
    expect(describeApiError(error, "fallback")).toMatch(/problem right now/);
  });

  it("rejects an answer in the wrong form instead of passing it on", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ ok: "yes" })));
    const error = await failure(apiFetch("/x", schema));
    expect(describeApiError(error, "fallback")).toMatch(/could not read/);
  });

  it("returns a valid answer", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ ok: true })));
    await expect(apiFetch("/x", schema)).resolves.toEqual({ ok: true });
  });
});

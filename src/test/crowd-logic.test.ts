import { describe, expect, it } from "vitest";

import type { CrowdLevel, GhatCrowd } from "@/lib/api/schemas";
import { recommendAlternatives } from "@/lib/crowd-logic";

const NOW = "2026-12-10T10:00:00.000Z";

function ghat(
  ghatId: string,
  level: CrowdLevel,
  options: { verified?: boolean; minutesAgo?: number; lat?: number } = {},
): GhatCrowd {
  const minutesAgo = options.minutesAgo ?? 5;
  return {
    ghatId,
    name: ghatId,
    lat: options.lat ?? 17,
    lng: 81.77,
    level,
    verified: options.verified ?? true,
    source: "test",
    updatedAt: new Date(new Date(NOW).getTime() - minutesAgo * 60_000).toISOString(),
  };
}

describe("recommendAlternatives", () => {
  const current = ghat("current", "high");

  it("recommends only ghats backed by verified crowd data", () => {
    const result = recommendAlternatives(
      current,
      [current, ghat("verified", "low"), ghat("unverified", "low", { verified: false })],
      NOW,
    );
    expect(result.map((g) => g.ghatId)).toEqual(["verified"]);
  });

  it("ignores readings that are too old", () => {
    const result = recommendAlternatives(
      current,
      [ghat("recent", "low", { minutesAgo: 30 }), ghat("old", "low", { minutesAgo: 31 })],
      NOW,
    );
    expect(result.map((g) => g.ghatId)).toEqual(["recent"]);
  });

  it("recommends only less crowded ghats", () => {
    const result = recommendAlternatives(
      ghat("current", "medium"),
      [ghat("high", "high"), ghat("medium", "medium"), ghat("low", "low")],
      NOW,
    );
    expect(result.map((g) => g.ghatId)).toEqual(["low"]);
  });

  it("puts the least crowded first, then the nearest", () => {
    const result = recommendAlternatives(
      current,
      [
        ghat("medium-near", "medium", { lat: 17.001 }),
        ghat("low-far", "low", { lat: 17.02 }),
        ghat("low-near", "low", { lat: 17.002 }),
      ],
      NOW,
    );
    expect(result.map((g) => g.ghatId)).toEqual(["low-near", "low-far", "medium-near"]);
  });

  it("recommends nothing when the current ghat is already low", () => {
    expect(recommendAlternatives(ghat("current", "low"), [ghat("other", "low")], NOW)).toEqual([]);
  });
});

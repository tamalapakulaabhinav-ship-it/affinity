import { MapPin, MapPinOff } from "lucide-react";
import { useState } from "react";

import { DemoNotice } from "@/components/demo-notice";
import { MapView } from "@/components/map/map-view";
import type { MapMarker } from "@/components/map/types";
import { Button } from "@/components/ui/button";
import type { FamilyGroup, FamilyMember } from "@/lib/api/schemas";
import { formatAgo } from "@/lib/crowd-logic";
import { MAP_CENTER } from "@/lib/demo/places";
import { useFamily } from "@/lib/family-store";

function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function statusText(member: FamilyMember): string {
  if (!member.sharing) return "Not sharing location";
  const where = member.nearPlace ? `Near ${member.nearPlace}` : "Sharing location";
  return member.lastSeenMinutesAgo === null
    ? where
    : `${where} · ${formatAgo(member.lastSeenMinutesAgo)}`;
}

export function MemberList({ group }: { group: FamilyGroup }) {
  const { addSampleMembers } = useFamily();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const markers: MapMarker[] = group.members.flatMap((member) =>
    member.sharing && member.location
      ? [
          {
            id: member.id,
            lat: member.location.lat,
            lng: member.location.lng,
            label: member.name,
            detail: statusText(member),
            tone: member.id === group.myMemberId ? "me" : "member",
          },
        ]
      : [],
  );
  const sharingCount = group.members.filter((member) => member.sharing).length;

  return (
    <section aria-labelledby="members-heading" className="rounded-xl border border-border bg-card p-4 shadow-card md:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="members-heading" className="text-lg font-semibold">
          Family members
        </h2>
        <p className="text-sm text-muted-foreground">
          {sharingCount} of {group.members.length} sharing location
        </p>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <ul className="grid content-start gap-2">
          {group.members.map((member) => (
            <li key={member.id}>
              <button
                type="button"
                onClick={() => setSelectedId(member.sharing ? member.id : null)}
                aria-pressed={selectedId === member.id}
                className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-border p-3 text-left transition-colors hover:bg-accent aria-pressed:border-primary aria-pressed:bg-primary-soft"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-teal-soft text-sm font-bold text-teal">
                  {initials(member.name)}
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-semibold">
                    {member.name}
                    <span className="font-normal text-muted-foreground"> · {member.relation}</span>
                  </span>
                  <span className="block truncate text-sm text-muted-foreground">
                    {statusText(member)}
                  </span>
                </span>
                {member.sharing ? (
                  <MapPin className="size-5 shrink-0 text-teal" aria-hidden="true" />
                ) : (
                  <MapPinOff className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                )}
              </button>
            </li>
          ))}
          {group.members.length === 1 ? (
            <li className="rounded-lg border border-dashed border-border p-3 text-sm text-muted-foreground">
              Nobody else has joined yet. Share your invitation code, or preview the dashboard with
              sample relatives.
              <Button variant="outline" size="sm" className="mt-2 block" onClick={addSampleMembers}>
                Add sample members
              </Button>
            </li>
          ) : null}
        </ul>
        <div className="grid content-start gap-2">
          <MapView
            markers={markers}
            route={null}
            center={MAP_CENTER}
            zoom={14}
            selectedId={selectedId}
            onSelect={setSelectedId}
            label="Map of family members sharing their location"
          />
          <DemoNotice>Positions of sample relatives are made up.</DemoNotice>
        </div>
      </div>
    </section>
  );
}

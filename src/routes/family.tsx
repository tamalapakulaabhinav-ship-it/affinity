import { createFileRoute } from "@tanstack/react-router";

import { GroupSetup } from "@/components/family/group-setup";
import { InviteCard } from "@/components/family/invite-card";
import { LocationSharing } from "@/components/family/location-sharing";
import { MemberList } from "@/components/family/member-list";
import { MissingPersonForm } from "@/components/family/missing-person-form";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { useFamily } from "@/lib/family-store";

export const Route = createFileRoute("/family")({
  head: () => ({
    meta: [
      { title: "Family connectivity — Pushkaralu 360" },
      { name: "description", content: "Create a family group, invite relatives with a code or QR, share location with consent and report a missing person." },
      { property: "og:title", content: "Family connectivity — Pushkaralu 360" },
      { property: "og:description", content: "Keep your family together at Godavari Pushkaralu with groups, invitations and consent-based location sharing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: FamilyPage,
});

function FamilyPage() {
  const { group, leaveGroup } = useFamily();
  const self = group?.members.find((member) => member.id === group.myMemberId);

  return (
    <>
      <PageHeader
        eyebrow="Family connectivity"
        title={group ? group.name : "Keep your family together"}
        description={
          group
            ? "Invite relatives, see who is sharing their location and report a missing person."
            : "Create a family group or join one with an invitation code."
        }
      >
        {group ? (
          <Button variant="outline" size="sm" className="self-start" onClick={leaveGroup}>
            Leave group
          </Button>
        ) : null}
      </PageHeader>
      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-6">
        {group ? (
          <>
            <div className="grid gap-4 lg:grid-cols-2">
              <InviteCard group={group} />
              <LocationSharing sharing={self?.sharing ?? false} />
            </div>
            <MemberList group={group} />
            <MissingPersonForm />
          </>
        ) : (
          <div className="mx-auto w-full max-w-xl">
            <GroupSetup />
            <p className="mt-3 text-sm text-muted-foreground">
              In this demonstration your group is kept only while this page stays open.
            </p>
          </div>
        )}
      </div>
    </>
  );
}

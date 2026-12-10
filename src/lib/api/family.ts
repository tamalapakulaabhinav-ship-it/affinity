import { DEMO_FAMILY_NAME, DEMO_MEMBERS } from "@/lib/demo/family";

import { apiFetch } from "./client";
import { isBackendConfigured } from "./config";
import { endpoints } from "./endpoints";
import {
  familyGroupSchema,
  familyMemberSchema,
  missingReportReceiptSchema,
  type FamilyGroup,
  type FamilyMember,
  type LatLng,
  type MissingReportInput,
  type MissingReportReceipt,
} from "./schemas";

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomCode(length: number): string {
  const values = crypto.getRandomValues(new Uint32Array(length));
  return Array.from(values, (v) => CODE_ALPHABET[v % CODE_ALPHABET.length] ?? "A").join("");
}

function me(name: string): FamilyMember {
  return {
    id: crypto.randomUUID(),
    name,
    relation: "You",
    sharing: false,
    location: null,
    nearPlace: null,
    lastSeenMinutesAgo: null,
  };
}

export async function createGroup(input: {
  groupName: string;
  memberName: string;
}): Promise<FamilyGroup> {
  if (isBackendConfigured()) {
    return apiFetch(endpoints.familyGroups, familyGroupSchema, { method: "POST", body: input });
  }
  const self = me(input.memberName);
  return {
    id: crypto.randomUUID(),
    name: input.groupName,
    inviteCode: randomCode(6),
    myMemberId: self.id,
    members: [self],
  };
}

/** Demo mode accepts any well-formed code and joins a sample family. */
export async function joinGroup(input: {
  inviteCode: string;
  memberName: string;
}): Promise<FamilyGroup> {
  if (isBackendConfigured()) {
    return apiFetch(endpoints.familyJoin, familyGroupSchema, { method: "POST", body: input });
  }
  const self = me(input.memberName);
  return {
    id: crypto.randomUUID(),
    name: DEMO_FAMILY_NAME,
    inviteCode: input.inviteCode,
    myMemberId: self.id,
    members: [self, ...DEMO_MEMBERS],
  };
}

export async function updateSharing(
  group: FamilyGroup,
  input: { sharing: boolean; location: LatLng | null },
): Promise<FamilyMember | null> {
  if (isBackendConfigured()) {
    return apiFetch(endpoints.familySharing(group.id, group.myMemberId), familyMemberSchema, {
      method: "PATCH",
      body: input,
    });
  }
  const self = group.members.find((member) => member.id === group.myMemberId);
  if (!self) return null;
  return {
    ...self,
    sharing: input.sharing,
    location: input.sharing ? input.location : null,
    nearPlace: null,
    lastSeenMinutesAgo: input.sharing ? 0 : null,
  };
}

export async function fileMissingReport(
  group: FamilyGroup,
  input: MissingReportInput,
): Promise<MissingReportReceipt> {
  if (isBackendConfigured()) {
    return apiFetch(endpoints.missingReports(group.id), missingReportReceiptSchema, {
      method: "POST",
      body: input,
    });
  }
  return {
    id: crypto.randomUUID(),
    reference: `DEMO-${randomCode(5)}`,
    submittedToAuthorities: false,
  };
}

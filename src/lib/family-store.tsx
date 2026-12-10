import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

import * as familyApi from "@/lib/api/family";
import type {
  FamilyGroup,
  LatLng,
  MissingReportInput,
  MissingReportReceipt,
} from "@/lib/api/schemas";
import { DEMO_MEMBERS } from "@/lib/demo/family";

export type FiledReport = MissingReportInput & MissingReportReceipt;

type FamilyContextValue = {
  group: FamilyGroup | null;
  reports: FiledReport[];
  createGroup: (input: { groupName: string; memberName: string }) => Promise<void>;
  joinGroup: (input: { inviteCode: string; memberName: string }) => Promise<void>;
  leaveGroup: () => void;
  addSampleMembers: () => void;
  setSharing: (sharing: boolean, location: LatLng | null) => Promise<void>;
  fileReport: (input: MissingReportInput) => Promise<FiledReport | null>;
};

const FamilyContext = createContext<FamilyContextValue | null>(null);

/** Holds the family group for this visit. Persistence belongs to the Flask backend. */
export function FamilyProvider({ children }: { children: ReactNode }) {
  const [group, setGroup] = useState<FamilyGroup | null>(null);
  const [reports, setReports] = useState<FiledReport[]>([]);

  const value = useMemo<FamilyContextValue>(
    () => ({
      group,
      reports,
      createGroup: async (input) => setGroup(await familyApi.createGroup(input)),
      joinGroup: async (input) => setGroup(await familyApi.joinGroup(input)),
      leaveGroup: () => {
        setGroup(null);
        setReports([]);
      },
      addSampleMembers: () =>
        setGroup((current) =>
          current && current.members.length === 1
            ? { ...current, members: [...current.members, ...DEMO_MEMBERS] }
            : current,
        ),
      setSharing: async (sharing, location) => {
        if (!group) return;
        const updated = await familyApi.updateSharing(group, { sharing, location });
        if (!updated) return;
        setGroup((current) =>
          current
            ? {
                ...current,
                members: current.members.map((member) =>
                  member.id === updated.id ? updated : member,
                ),
              }
            : current,
        );
      },
      fileReport: async (input) => {
        if (!group) return null;
        const receipt = await familyApi.fileMissingReport(group, input);
        const filed = { ...input, ...receipt };
        setReports((current) => [filed, ...current]);
        return filed;
      },
    }),
    [group, reports],
  );

  return <FamilyContext.Provider value={value}>{children}</FamilyContext.Provider>;
}

export function useFamily(): FamilyContextValue {
  const value = useContext(FamilyContext);
  if (!value) throw new Error("useFamily must be used inside FamilyProvider");
  return value;
}

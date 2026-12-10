/** Paths the Flask backend is expected to serve. Contract: docs/flask-api.md */
export const endpoints = {
  crowd: "/api/crowd/ghats",
  walkingRoute: (fromGhatId: string, toGhatId: string) =>
    `/api/crowd/routes?from=${encodeURIComponent(fromGhatId)}&to=${encodeURIComponent(toGhatId)}`,
  services: "/api/services",
  familyGroups: "/api/family/groups",
  familyJoin: "/api/family/groups/join",
  familySharing: (groupId: string, memberId: string) =>
    `/api/family/groups/${encodeURIComponent(groupId)}/members/${encodeURIComponent(memberId)}/sharing`,
  missingReports: (groupId: string) =>
    `/api/family/groups/${encodeURIComponent(groupId)}/missing-reports`,
  assistantChat: "/api/assistant/chat",
} as const;

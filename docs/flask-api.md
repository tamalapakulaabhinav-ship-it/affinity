# Flask backend contract

The frontend switches from demonstration data to the Flask backend when
`VITE_API_BASE_URL` is set (for example `https://api.example.org`). It is a public
URL, not a secret. All third-party API keys stay on the Flask server; the browser
sends none. Enable CORS on Flask for the app's origin.

Response shapes are the zod schemas in `src/lib/api/schemas.ts`; every response is
validated against them. Paths live in `src/lib/api/endpoints.ts`.

| Method | Path | Request body | Response schema |
| --- | --- | --- | --- |
| GET | `/api/crowd/ghats` | – | `crowdSnapshotSchema` |
| GET | `/api/crowd/routes?from=<ghatId>&to=<ghatId>` | – | `walkingRouteSchema` |
| GET | `/api/services` | – | `servicesResponseSchema` |
| POST | `/api/family/groups` | `{ groupName, memberName }` | `familyGroupSchema` |
| POST | `/api/family/groups/join` | `{ inviteCode, memberName }` | `familyGroupSchema` |
| PATCH | `/api/family/groups/<groupId>/members/<memberId>/sharing` | `{ sharing, location: { lat, lng } \| null }` | `familyMemberSchema` |
| POST | `/api/family/groups/<groupId>/missing-reports` | `missingReportInputSchema` | `missingReportReceiptSchema` |
| POST | `/api/assistant/chat` | `{ language: "en"\|"te"\|"hi", messages: [{ role, content }] }` | `assistantReplySchema` |

Notes

- Crowd readings carry `verified`, `source` and `updatedAt` (ISO 8601). The app only
  recommends ghats whose reading is verified and at most 30 minutes old.
- Set `isDemo: false` in responses that come from real sources; the app shows a
  demonstration notice whenever `isDemo` is true.
- Without `VITE_API_BASE_URL`, the assistant answers through Lovable AI on the app's
  own server (`src/lib/assistant.functions.ts`).

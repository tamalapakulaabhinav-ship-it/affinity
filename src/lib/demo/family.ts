import type { FamilyMember } from "@/lib/api/schemas";

/** DEMONSTRATION DATA: sample relatives with made-up positions. */
export const DEMO_FAMILY_NAME = "Rao Family";

export const DEMO_MEMBERS: FamilyMember[] = [
  { id: "demo-1", name: "Lakshmi Rao", relation: "Mother", sharing: true, location: { lat: 17.0078, lng: 81.7706 }, nearPlace: "Pushkar Ghat", lastSeenMinutesAgo: 2 },
  { id: "demo-2", name: "Venkat Rao", relation: "Father", sharing: true, location: { lat: 17.0039, lng: 81.7703 }, nearPlace: "Markandeya Swamy Temple", lastSeenMinutesAgo: 5 },
  { id: "demo-3", name: "Anjali Rao", relation: "Daughter", sharing: true, location: { lat: 17.0085, lng: 81.7712 }, nearPlace: "Annadanam Centre – Pushkar Ghat", lastSeenMinutesAgo: 1 },
  { id: "demo-4", name: "Subbamma Rao", relation: "Grandmother", sharing: false, location: null, nearPlace: null, lastSeenMinutesAgo: null },
];

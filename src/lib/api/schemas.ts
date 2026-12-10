import { z } from "zod";

/** Shapes exchanged with the Flask backend. Every response is validated against these. */

export const languageSchema = z.enum(["en", "te", "hi"]);
export type Language = z.infer<typeof languageSchema>;

export const latLngSchema = z.object({ lat: z.number(), lng: z.number() });
export type LatLng = z.infer<typeof latLngSchema>;

// Crowd assistance
export const crowdLevelSchema = z.enum(["low", "medium", "high"]);
export type CrowdLevel = z.infer<typeof crowdLevelSchema>;

export const ghatCrowdSchema = z.object({
  ghatId: z.string(),
  name: z.string(),
  lat: z.number(),
  lng: z.number(),
  level: crowdLevelSchema,
  verified: z.boolean(),
  source: z.string(),
  updatedAt: z.string(),
});
export type GhatCrowd = z.infer<typeof ghatCrowdSchema>;

export const crowdSnapshotSchema = z.object({
  fetchedAt: z.string(),
  isDemo: z.boolean(),
  ghats: z.array(ghatCrowdSchema),
});
export type CrowdSnapshot = z.infer<typeof crowdSnapshotSchema>;

export const walkingRouteSchema = z.object({
  fromGhatId: z.string(),
  toGhatId: z.string(),
  distanceMeters: z.number(),
  minutes: z.number(),
  steps: z.array(z.string()),
  path: z.array(z.tuple([z.number(), z.number()])),
  isDemo: z.boolean(),
});
export type WalkingRoute = z.infer<typeof walkingRouteSchema>;

// Nearby services
export const serviceCategorySchema = z.enum([
  "food",
  "accommodation",
  "hospital",
  "helpdesk",
  "hotel",
  "temple",
  "transport",
]);
export type ServiceCategory = z.infer<typeof serviceCategorySchema>;

export const servicePlaceSchema = z.object({
  id: z.string(),
  category: serviceCategorySchema,
  name: z.string(),
  lat: z.number(),
  lng: z.number(),
  address: z.string(),
  hours: z.string().nullable(),
  note: z.string().nullable(),
});
export type ServicePlace = z.infer<typeof servicePlaceSchema>;

export const servicesResponseSchema = z.object({
  isDemo: z.boolean(),
  places: z.array(servicePlaceSchema),
});
export type ServicesResponse = z.infer<typeof servicesResponseSchema>;

// Family connectivity
export const familyMemberSchema = z.object({
  id: z.string(),
  name: z.string(),
  relation: z.string(),
  sharing: z.boolean(),
  location: latLngSchema.nullable(),
  nearPlace: z.string().nullable(),
  lastSeenMinutesAgo: z.number().nullable(),
});
export type FamilyMember = z.infer<typeof familyMemberSchema>;

export const familyGroupSchema = z.object({
  id: z.string(),
  name: z.string(),
  inviteCode: z.string(),
  myMemberId: z.string(),
  members: z.array(familyMemberSchema),
});
export type FamilyGroup = z.infer<typeof familyGroupSchema>;

export const missingReportInputSchema = z.object({
  personName: z.string().trim().min(1, "Enter the person's name").max(80),
  age: z.string().trim().max(3),
  lastSeenPlace: z.string().trim().min(1, "Enter where they were last seen").max(120),
  lastSeenTime: z.string().trim().min(1, "Enter when they were last seen").max(60),
  description: z.string().trim().min(1, "Describe clothing or appearance").max(500),
  contactPhone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{7,15}$/, "Enter a valid phone number"),
});
export type MissingReportInput = z.infer<typeof missingReportInputSchema>;

export const missingReportReceiptSchema = z.object({
  id: z.string(),
  reference: z.string(),
  submittedToAuthorities: z.boolean(),
});
export type MissingReportReceipt = z.infer<typeof missingReportReceiptSchema>;

// AI assistant
export const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string(),
});
export type ChatMessage = z.infer<typeof chatMessageSchema>;

export const assistantReplySchema = z.object({
  reply: z.string(),
  isDemo: z.boolean(),
});
export type AssistantReply = z.infer<typeof assistantReplySchema>;

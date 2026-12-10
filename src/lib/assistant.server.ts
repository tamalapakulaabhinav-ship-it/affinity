import { streamResponse } from "@lovable.dev/ai-gateway";

import type { ChatMessage, Language } from "@/lib/api/schemas";
import { CATEGORY_LABELS, DEMO_GHATS, DEMO_SERVICES } from "@/lib/demo/places";

const LANGUAGE_NAMES: Record<Language, string> = {
  en: "English",
  te: "Telugu (in Telugu script)",
  hi: "Hindi (in Devanagari script)",
};

function buildInstructions(language: Language): string {
  const ghats = DEMO_GHATS.map((ghat) => ghat.name).join(", ");
  const services = DEMO_SERVICES.map(
    (place) => `- ${CATEGORY_LABELS[place.category]}: ${place.name} (${place.address})`,
  ).join("\n");
  return [
    "You are the Pushkaralu 360 assistant, helping pilgrims at Godavari Pushkaralu in Rajamahendravaram, Andhra Pradesh.",
    `Always answer in ${LANGUAGE_NAMES[language]}, whatever language the question is in.`,
    "Help with ghats, free food, transport, accommodation and medical assistance. Keep answers short, practical and easy to read on a phone; use short bullet lists.",
    "You have no live government, crowd, transport or booking data. Never state live crowd levels, schedules, prices or availability as fact; say they must be confirmed at a help desk or official source.",
    "The app shows sample listings only. You may mention them as examples and must say they are demonstration listings:",
    `Ghats: ${ghats}.`,
    services,
    "Point people to the app's pages when useful: Crowd (ghat crowd levels and walking routes), Services (map of nearby places), Family (group location sharing and missing-person reports).",
    "For any emergency, tell them to call 112 (emergency) or 108 (ambulance) and go to the nearest help desk or police post. Give only general first-aid guidance, never a diagnosis.",
    "If asked about something unrelated to the pilgrimage, politely steer back.",
  ].join("\n");
}

export async function askLovableAi(messages: ChatMessage[], language: Language): Promise<string> {
  const stream = await streamResponse({
    model: "openai/gpt-6-astra",
    instructions: buildInstructions(language),
    input: messages.map((message) => ({ role: message.role, content: message.content })),
  });
  let text = "";
  for await (const event of stream) {
    if (event.type === "response.output_text.delta") text += event.delta;
  }
  return text.trim();
}

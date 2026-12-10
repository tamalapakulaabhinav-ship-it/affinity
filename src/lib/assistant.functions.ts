import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { chatMessageSchema, languageSchema } from "@/lib/api/schemas";

import { askLovableAi } from "./assistant.server";

const inputSchema = z.object({
  language: languageSchema,
  messages: z
    .array(chatMessageSchema.extend({ content: z.string().min(1).max(2000) }))
    .min(1)
    .max(30),
});

/** Public (the app has no accounts): input is size-limited and nothing private is returned. */
export const askAssistant = createServerFn({ method: "POST" })
  .inputValidator((data) => inputSchema.parse(data))
  .handler(async ({ data }) => {
    try {
      const reply = await askLovableAi(data.messages, data.language);
      return { reply, failed: reply === "" };
    } catch (error) {
      console.error("Assistant request failed", error);
      return { reply: "", failed: true };
    }
  });

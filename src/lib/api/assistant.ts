import { apiFetch } from "./client";
import { isBackendConfigured } from "./config";
import { endpoints } from "./endpoints";
import { assistantReplySchema, type ChatMessage, type Language } from "./schemas";

export type AssistantRequest = { language: Language; messages: ChatMessage[] };
type BuiltInAssistant = (args: {
  data: AssistantRequest;
}) => Promise<{ reply: string; failed: boolean }>;

/**
 * Sends the whole conversation. Uses the Flask backend when configured,
 * otherwise the app's built-in AI (called on the server, no key in the browser).
 */
export async function sendAssistantMessage(
  request: AssistantRequest,
  builtIn: BuiltInAssistant,
): Promise<string> {
  if (isBackendConfigured()) {
    const result = await apiFetch(endpoints.assistantChat, assistantReplySchema, {
      method: "POST",
      body: request,
    });
    return result.reply;
  }
  const result = await builtIn({ data: request });
  if (result.failed) throw new Error("The assistant could not answer");
  return result.reply;
}

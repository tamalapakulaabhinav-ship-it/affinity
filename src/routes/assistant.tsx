import { createFileRoute } from "@tanstack/react-router";

import { AssistantChat } from "@/components/assistant/chat";

export const Route = createFileRoute("/assistant")({
  head: () => ({
    meta: [
      { title: "Multilingual assistant — Pushkaralu 360" },
      { name: "description", content: "Ask about ghats, food, transport, accommodation and medical help in Telugu, English or Hindi, by typing or speaking." },
      { property: "og:title", content: "Multilingual assistant — Pushkaralu 360" },
      { property: "og:description", content: "A pilgrim assistant for Godavari Pushkaralu in Telugu, English and Hindi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AssistantChat,
});

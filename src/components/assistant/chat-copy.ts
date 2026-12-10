import type { Language } from "@/lib/api/schemas";

export const LANGUAGE_OPTIONS: { value: Language; label: string }[] = [
  { value: "en", label: "English" },
  { value: "te", label: "తెలుగు" },
  { value: "hi", label: "हिन्दी" },
];

type ChatCopy = {
  welcome: string;
  placeholder: string;
  thinking: string;
  suggestions: string[];
};

export const CHAT_COPY: Record<Language, ChatCopy> = {
  en: {
    welcome:
      "Namaste! Ask me about ghats, free food, transport, accommodation or medical help at Godavari Pushkaralu.",
    placeholder: "Type your question",
    thinking: "Thinking…",
    suggestions: [
      "Which ghats can I visit?",
      "Where is free food available?",
      "How do I reach by train or bus?",
      "Where can I stay?",
      "I need medical help",
    ],
  },
  te: {
    welcome:
      "నమస్కారం! గోదావరి పుష్కరాలలో ఘాట్లు, ఉచిత భోజనం, రవాణా, వసతి లేదా వైద్య సహాయం గురించి నన్ను అడగండి.",
    placeholder: "మీ ప్రశ్నను టైప్ చేయండి",
    thinking: "ఆలోచిస్తోంది…",
    suggestions: [
      "ఏ ఘాట్లకు వెళ్లవచ్చు?",
      "ఉచిత భోజనం ఎక్కడ దొరుకుతుంది?",
      "రైలు లేదా బస్సులో ఎలా చేరుకోవాలి?",
      "వసతి ఎక్కడ దొరుకుతుంది?",
      "నాకు వైద్య సహాయం కావాలి",
    ],
  },
  hi: {
    welcome:
      "नमस्ते! गोदावरी पुष्करालु में घाट, मुफ़्त भोजन, परिवहन, ठहरने या चिकित्सा सहायता के बारे में मुझसे पूछें।",
    placeholder: "अपना सवाल लिखें",
    thinking: "सोच रहा हूँ…",
    suggestions: [
      "मैं किन घाटों पर जा सकता हूँ?",
      "मुफ़्त भोजन कहाँ मिलेगा?",
      "ट्रेन या बस से कैसे पहुँचें?",
      "ठहरने की जगह कहाँ मिलेगी?",
      "मुझे चिकित्सा सहायता चाहिए",
    ],
  },
};

import { useRef, useState } from "react";

import type { Language } from "@/lib/api/schemas";

const VOICE_LOCALES: Record<Language, string> = { en: "en-IN", te: "te-IN", hi: "hi-IN" };

type VoiceResult = "started" | "unsupported";

/** Voice typing through the browser's built-in speech recognition. */
export function useVoiceInput(language: Language, onText: (text: string) => void) {
  const [listening, setListening] = useState(false);
  const [failed, setFailed] = useState(false);
  const recognitionRef = useRef<VoiceRecognition | null>(null);

  function start(): VoiceResult {
    const Recognition = window.webkitSpeechRecognition;
    if (!Recognition) return "unsupported";
    const recognition = new Recognition();
    recognition.lang = VOICE_LOCALES[language];
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.addEventListener("result", (event) => {
      const text = event.results[0]?.[0]?.transcript ?? "";
      if (text) onText(text);
    });
    recognition.addEventListener("error", () => setFailed(true));
    recognition.addEventListener("end", () => setListening(false));
    recognitionRef.current = recognition;
    setFailed(false);
    setListening(true);
    recognition.start();
    return "started";
  }

  function stop() {
    recognitionRef.current?.stop();
  }

  return { listening, failed, start, stop };
}

// Global declarations for the browser's built-in speech recognition (Chrome, Safari).
interface VoiceRecognitionEvent {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}

interface VoiceRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  addEventListener(type: "result", listener: (event: VoiceRecognitionEvent) => void): void;
  addEventListener(type: "error" | "end", listener: () => void): void;
  start(): void;
  stop(): void;
}

interface Window {
  webkitSpeechRecognition?: new () => VoiceRecognition;
}

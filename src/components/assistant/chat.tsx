import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Mic, MicOff, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import ReactMarkdown from "react-markdown";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { describeApiError } from "@/lib/api/client";
import { sendAssistantMessage } from "@/lib/api/assistant";
import type { ChatMessage, Language } from "@/lib/api/schemas";
import { askAssistant } from "@/lib/assistant.functions";
import { cn } from "@/lib/utils";

import { CHAT_COPY, LANGUAGE_OPTIONS } from "./chat-copy";
import { useVoiceInput } from "./use-voice-input";

type DisplayMessage = ChatMessage & { id: number };

export function AssistantChat() {
  const [language, setLanguage] = useState<Language>("en");
  const [messages, setMessages] = useState<DisplayMessage[]>([]);
  const [draft, setDraft] = useState("");
  const nextId = useRef(1);
  const endRef = useRef<HTMLDivElement>(null);
  const copy = CHAT_COPY[language];

  const askBuiltIn = useServerFn(askAssistant);
  const ask = useMutation({
    mutationFn: (history: ChatMessage[]) =>
      sendAssistantMessage({ language, messages: history }, askBuiltIn),
    onSuccess: (reply) => append("assistant", reply),
    onError: (error) =>
      toast.error(
        describeApiError(error, "The assistant could not answer. Please try again, or ask at a help desk."),
      ),
  });

  const voice = useVoiceInput(language, (text) =>
    setDraft((current) => (current ? `${current} ${text}` : text)),
  );

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, ask.isPending]);

  function append(role: ChatMessage["role"], content: string): DisplayMessage {
    const message = { id: nextId.current, role, content };
    nextId.current += 1;
    setMessages((current) => [...current, message]);
    return message;
  }

  function send(text: string) {
    const content = text.trim();
    if (!content || ask.isPending) return;
    const userMessage = append("user", content.slice(0, 2000));
    setDraft("");
    const history = [...messages, userMessage].map(({ role, content: body }) => ({
      role,
      content: body,
    }));
    ask.mutate(history);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    send(draft);
  }

  function toggleVoice() {
    if (voice.listening) {
      voice.stop();
      return;
    }
    if (voice.start() === "unsupported") {
      toast.error("Voice input is not available in this browser. Try Chrome on Android.");
    }
  }

  return (
    <div className="mx-auto flex h-[calc(100dvh-10.5rem)] w-full max-w-3xl flex-col px-4 md:h-[calc(100dvh-11rem)]">
      <div className="flex flex-wrap items-center justify-between gap-2 py-3">
        <h1 className="text-lg font-bold tracking-tight">Pilgrim assistant</h1>
        <div role="radiogroup" aria-label="Answer language" className="flex rounded-lg border border-border bg-card p-1">
          {LANGUAGE_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={language === option.value}
              onClick={() => setLanguage(option.value)}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground aria-checked:bg-primary aria-checked:text-primary-foreground"
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div
        role="log"
        aria-label="Conversation"
        aria-live="polite"
        className="flex-1 space-y-3 overflow-y-auto rounded-xl border border-border bg-card p-3"
      >
        <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-teal-soft px-4 py-3 text-foreground">
          {copy.welcome}
        </div>
        {messages.length === 0 ? (
          <div className="flex flex-wrap gap-2 pt-1">
            {copy.suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => send(suggestion)}
                className="rounded-full border border-primary/30 bg-primary-soft px-3 py-2 text-left text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground"
              >
                {suggestion}
              </button>
            ))}
          </div>
        ) : null}
        {messages.map((message) => (
          <div
            key={message.id}
            data-role={message.role}
            className={cn(
              "max-w-[85%] rounded-2xl px-4 py-3",
              message.role === "user"
                ? "ml-auto rounded-tr-sm bg-primary text-primary-foreground"
                : "rounded-tl-sm bg-teal-soft text-foreground",
            )}
          >
            {message.role === "assistant" ? (
              <div className="space-y-2 [&_a]:underline [&_li]:ml-5 [&_ol]:list-decimal [&_strong]:font-semibold [&_ul]:list-disc">
                <ReactMarkdown>{message.content}</ReactMarkdown>
              </div>
            ) : (
              message.content
            )}
          </div>
        ))}
        {ask.isPending ? (
          <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-teal-soft px-4 py-3 text-muted-foreground">
            {copy.thinking}
          </div>
        ) : null}
        <div ref={endRef} />
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 py-3">
        <Button
          type="button"
          variant={voice.listening ? "destructive" : "outline"}
          size="icon"
          className="size-11"
          onClick={toggleVoice}
          aria-label={voice.listening ? "Stop voice input" : "Speak your question"}
          aria-pressed={voice.listening}
        >
          {voice.listening ? <MicOff className="size-5" /> : <Mic className="size-5" />}
        </Button>
        <Input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={voice.listening ? "Listening…" : copy.placeholder}
          aria-label="Your question"
          maxLength={2000}
          className="h-11 text-base"
        />
        <Button type="submit" size="icon" className="size-11" disabled={ask.isPending || !draft.trim()} aria-label="Send">
          <Send className="size-5" />
        </Button>
      </form>
      <p className="pb-2 text-center text-xs text-muted-foreground">
        {voice.failed ? "Voice input did not work. Please type instead. " : ""}
        AI answers can be wrong and use no live data. Confirm at a help desk. Emergency: 112.
      </p>
    </div>
  );
}

// Adapted documented HeroUI Pro example; see ../README.md.
import {useEffect, useRef, useState} from "react";

// A stand-in for `useChat` from `@ai-sdk/react` (AI SDK 5 and later) that replays one scripted reply on screen.

type PartState = "done" | "streaming";

type UIPart =
  | {state?: PartState; text: string; type: "reasoning"}
  | {state?: PartState; text: string; type: "text"}
  | {type: "step-start"};

export type UIMessage<METADATA = unknown> = {
  id: string;
  metadata?: METADATA;
  parts: UIPart[];
  role: "assistant" | "user";
};

type ChatStatus = "error" | "ready" | "streaming" | "submitted";

type UseChatOptions<MESSAGE> = {
  onFinish?: (options: {isAbort: boolean; isError: boolean; message: MESSAGE}) => void;
};

const PROMPT = "What are the headline changes in Tailwind CSS v4.0?";
const REASONING =
  "The user wants the headline changes in Tailwind CSS v4.0. The release post covers the new engine and CSS-first configuration, so I will summarize both.";
const ANSWER =
  "Tailwind CSS v4.0 ships a faster engine, CSS-first configuration with @theme, and automatic content detection.";

const prefixes = (text: string) => {
  const words = text.split(/(?<= )/);

  return words.map((_, index) => words.slice(0, index).join("")).concat(text);
};

const STEP_START: UIPart = {type: "step-start"};
const REASONING_DONE: UIPart = {state: "done", text: REASONING, type: "reasoning"};

// The reply after each streamed chunk.
const FRAMES: UIPart[][] = [
  ...prefixes(REASONING).map((text): UIPart[] => [
    STEP_START,
    {state: "streaming", text, type: "reasoning"},
  ]),
  ...prefixes(ANSWER).map((text): UIPart[] => [
    STEP_START,
    REASONING_DONE,
    {state: "streaming", text, type: "text"},
  ]),
  [STEP_START, REASONING_DONE, {state: "done", text: ANSWER, type: "text"}],
];

const ANSWER_START = prefixes(REASONING).length;
const SUBMIT_MS = 400;
const FIRST_CHUNK_MS = 1200;
const CHUNK_MS = 80;

const getDelay = (received: number) => {
  if (received === 0) return SUBMIT_MS;

  return received === 1 ? FIRST_CHUNK_MS : CHUNK_MS;
};

const toDuration = (chunks: number) =>
  `${Math.max(1, Math.round((SUBMIT_MS + FIRST_CHUNK_MS + chunks * CHUNK_MS) / 1000))}s`;

export function useChat<MESSAGE extends UIMessage = UIMessage>({
  onFinish,
}: UseChatOptions<MESSAGE> = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [received, setReceived] = useState(0);
  const [status, setStatus] = useState<ChatStatus>("submitted");
  const isRunning = status === "submitted" || status === "streaming";

  const prompt = {
    id: "message-1",
    parts: [{state: "done", text: PROMPT, type: "text"}],
    role: "user",
  } as MESSAGE;
  // Your server sends the thinking time as message metadata.
  const reply = {
    id: "message-2",
    metadata: {duration: toDuration(Math.min(received, ANSWER_START))},
    parts: FRAMES[received - 1] ?? [],
    role: "assistant",
  } as MESSAGE;

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => setIsVisible(!!entry?.isIntersecting));

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || !isRunning) return;

    const timer = setTimeout(() => {
      if (received < FRAMES.length) {
        setReceived(received + 1);
        setStatus("streaming");
      } else {
        setStatus("ready");
        onFinish?.({isAbort: false, isError: false, message: reply});
      }
    }, getDelay(received));

    return () => clearTimeout(timer);
  }, [isVisible, received, status]);

  const stop = () => {
    if (!isRunning) return;
    setStatus("ready");
    onFinish?.({isAbort: true, isError: false, message: reply});
  };

  return {messages: received > 0 ? [prompt, reply] : [prompt], ref, status, stop};
}

// Adapted documented HeroUI Pro example; see ../README.md.
import type {ApprovalCardSubmitResult} from "@vezham/react-pro-v3";

import {useEffect, useRef, useState} from "react";

// A stand-in for `useChat` from `@ai-sdk/react` (AI SDK 5 and later) with one `ask_user` tool call.

export type AskUserInput = {
  questions: {
    multiSelect: boolean;
    options: {description?: string; label: string}[];
    question: string;
  }[];
};

type AskUserPart = {toolCallId: string; type: "tool-ask_user"} & (
  | {input?: undefined; state: "input-streaming"}
  | {input: AskUserInput; state: "input-available"}
  | {input: AskUserInput; output: ApprovalCardSubmitResult; state: "output-available"}
  | {errorText: string; input: AskUserInput; state: "output-error"}
);

type UIPart = AskUserPart | {text: string; type: "text"};

export type UIMessage = {
  id: string;
  parts: UIPart[];
  role: "assistant" | "user";
};

type AddToolOutputOptions = {tool: "ask_user"; toolCallId: string} & (
  | {errorText?: never; output: ApprovalCardSubmitResult; state?: "output-available"}
  | {errorText: string; output?: never; state: "output-error"}
);

const INPUT: AskUserInput = {
  questions: [
    {
      multiSelect: false,
      options: [
        {description: "Lands Saturday 3:20 PM, $1,240", label: "11:05 AM nonstop"},
        {description: "Lands Saturday 6:55 PM, $860", label: "8:40 AM one-stop"},
        {description: "Lands Sunday 5:30 AM, $790", label: "11:50 PM red-eye"},
      ],
      question: "Which flight works best?",
    },
    {
      multiSelect: true,
      options: [
        {description: "23 kg, $75 each way", label: "Checked bag"},
        {description: "Aisle seat in row 14, $120", label: "Extra legroom"},
        {description: "A driver waiting at arrivals, $95", label: "Airport pickup"},
      ],
      question: "Anything to add?",
    },
  ],
};

const PROMPT: UIMessage = {
  id: "message-1",
  parts: [{text: "Book me a flight to Tokyo next Friday", type: "text"}],
  role: "user",
};

const INTRO = "I found three flights. Two quick questions first.";
const TOOL_CALL_ID = "call-1";
const INPUT_MS = 800;
const REPLY_MS = 600;

const toReply = (part: AskUserPart) => {
  if (part.state === "output-error") return "Stopped. Nothing was booked.";
  if (part.state !== "output-available") return null;

  const flight = part.output.answers[INPUT.questions[0]!.question];

  if (flight?.selected[0]) return `Booking the ${flight.selected[0]} flight.`;
  if (flight?.custom) return `Searching again for "${flight.custom}".`;

  return "No flight picked, so I'll keep looking.";
};

export function useChat() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [part, setPart] = useState<AskUserPart>({
    state: "input-streaming",
    toolCallId: TOOL_CALL_ID,
    type: "tool-ask_user",
  });
  const [reply, setReply] = useState<string | null>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => setIsVisible(!!entry?.isIntersecting));

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // The tool call arrives once the demo is on screen.
  useEffect(() => {
    if (!isVisible || part.state !== "input-streaming") return;

    const timer = setTimeout(
      () => setPart((current) => ({...current, input: INPUT, state: "input-available"})),
      INPUT_MS,
    );

    return () => clearTimeout(timer);
  }, [isVisible, part.state]);

  // `sendAutomaticallyWhen` resumes the run once the output is in.
  useEffect(() => {
    const text = toReply(part);

    if (!text) return;

    const timer = setTimeout(() => setReply(text), REPLY_MS);

    return () => clearTimeout(timer);
  }, [part]);

  const addToolOutput = (options: AddToolOutputOptions) => {
    if (part.state !== "input-available" || options.toolCallId !== part.toolCallId) return;

    setPart(
      options.state === "output-error"
        ? {...part, errorText: options.errorText, state: "output-error"}
        : {...part, output: options.output, state: "output-available"},
    );
  };

  const answer: UIMessage = {
    id: "message-2",
    parts: [
      {text: INTRO, type: "text"},
      part,
      ...(reply ? [{text: reply, type: "text" as const}] : []),
    ],
    role: "assistant",
  };

  return {addToolOutput, messages: [PROMPT, answer], ref};
}

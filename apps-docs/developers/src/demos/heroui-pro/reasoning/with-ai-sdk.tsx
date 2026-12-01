// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {ComponentProps} from "react";

import type {UIMessage} from "./mock-chat";
import type {ReasoningStatus} from "@vezham/react-pro-v3";

import {Button} from "@vezham/react-v3";
import {useState} from "react";

import {Reasoning} from "@vezham/react-pro-v3";

import {useChat} from "./mock-chat";

type Message = UIMessage<{duration?: string}>;

export function WithAiSdk(props: Partial<ComponentProps<typeof Reasoning>>) {
  const [endedEarly, setEndedEarly] = useState<Record<string, "error" | "stopped">>({});
  const {messages, ref, status, stop} = useChat<Message>({
    // Also runs after a stop or an error.
    onFinish: ({isAbort, isError, message}) => {
      if (isAbort || isError) {
        setEndedEarly((current) => ({...current, [message.id]: isAbort ? "stopped" : "error"}));
      }
    },
  });
  const lastId = messages[messages.length - 1]?.id;

  const toStatus = (message: Message, state?: "done" | "streaming"): ReasoningStatus => {
    if (state !== "streaming") return "complete";
    // A stop or an error leaves the part at `streaming`, so the recorded outcome wins.
    const ended = endedEarly[message.id];

    if (ended) return ended;
    if (message.id !== lastId) return "complete";
    if (status === "error") return "error";

    return status === "streaming" ? "streaming" : "complete";
  };

  return (
    <div ref={ref} className="flex w-full flex-col gap-4">
      <Button
        className="self-start"
        isDisabled={status !== "submitted" && status !== "streaming"}
        size="sm"
        variant="secondary"
        onPress={stop}
      >
        Stop
      </Button>
      {messages.map((message) => {
        const text = message.parts
          .filter((part) => part.type === "text")
          .map((part) => part.text)
          .join("");
        const reasoning = message.parts.filter((part) => part.type === "reasoning");

        return (
          <div key={message.id} className="flex flex-col gap-2">
            {reasoning.length > 0 ? (
              <Reasoning
                duration={message.metadata?.duration}
                status={toStatus(message, reasoning[reasoning.length - 1]?.state)} {...props}>
                <Reasoning.Trigger />
                <Reasoning.Content>
                  <Reasoning.Text>{reasoning.map((part) => part.text).join("\n\n")}</Reasoning.Text>
                </Reasoning.Content>
              </Reasoning>
            ) : null}
            {text ? (
              <p className={message.role === "user" ? "text-sm font-medium" : "text-sm"}>{text}</p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

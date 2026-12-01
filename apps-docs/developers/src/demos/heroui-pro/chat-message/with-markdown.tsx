// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {ChatMessageAssistantProps} from "@vezham/react-pro-v3/chat-message";

import {ChatMessage} from "@vezham/react-pro-v3";
import {Markdown} from "@vezham/react-pro-v3/markdown";

const ANSWER = `Here is a concise answer with **markdown** support:

\`\`\`ts
export type ChatStatus = "ready" | "streaming";
\`\`\`

The UI stays presentation-only. Your SDK owns the message array.`;

export function WithMarkdown(props: Partial<ChatMessageAssistantProps>) {
  return (
    <div className="mx-auto flex w-full max-w-[714px] flex-col gap-8">
      <ChatMessage.User>
        <ChatMessage.Bubble>
          <ChatMessage.Content>Show me markdown inside assistant messages.</ChatMessage.Content>
        </ChatMessage.Bubble>
      </ChatMessage.User>

      <ChatMessage.Assistant {...props}>
        <ChatMessage.Avatar alt="Assistant" fallback="AI" />
        <ChatMessage.Body>
          <ChatMessage.Content>
            <Markdown>{ANSWER}</Markdown>
          </ChatMessage.Content>
        </ChatMessage.Body>
      </ChatMessage.Assistant>
    </div>
  );
}

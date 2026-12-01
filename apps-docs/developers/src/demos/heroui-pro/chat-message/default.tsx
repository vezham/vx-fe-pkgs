// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {ChatMessage, ChatMessageActions} from "@vezham/react-pro-v3";
import type {ChatMessageAssistantProps} from "@vezham/react-pro-v3/chat-message";

export function Default(props: Partial<ChatMessageAssistantProps>) {
  return (
    <div className="mx-auto flex w-full max-w-[714px] flex-col gap-8">
      <ChatMessage.User>
        <ChatMessage.Bubble>
          <ChatMessage.Content>
            Can you explain how compound components help AI chat UIs stay SDK-agnostic?
          </ChatMessage.Content>
        </ChatMessage.Bubble>
      </ChatMessage.User>

      <ChatMessage.Assistant {...props}>
        <ChatMessage.Avatar alt="Assistant" fallback="AI" />
        <ChatMessage.Body>
          <ChatMessage.Content>
            Compound components let you compose message layout explicitly while keeping state in
            your app layer.
          </ChatMessage.Content>
          <ChatMessageActions>
            <ChatMessageActions.Copy aria-label="Copy" tooltip="Copy" />
            <ChatMessageActions.ThumbsUp aria-label="Good response" tooltip="Good response" />
            <ChatMessageActions.ThumbsDown aria-label="Bad response" tooltip="Bad response" />
            <ChatMessageActions.Regenerate aria-label="Regenerate" tooltip="Regenerate" />
          </ChatMessageActions>
        </ChatMessage.Body>
      </ChatMessage.Assistant>
    </div>
  );
}

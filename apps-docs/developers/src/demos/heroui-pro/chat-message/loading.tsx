// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {ChatMessageAssistantProps} from "@vezham/react-pro-v3/chat-message";

import {ChatLoader, ChatMessage, Loader, TextShimmer} from "@vezham/react-pro-v3";

export function Loading(props: Partial<ChatMessageAssistantProps>) {
  return (
    <div className="mx-auto flex w-full max-w-[714px] flex-col gap-8">
      <ChatMessage.User>
        <ChatMessage.Bubble>
          <ChatMessage.Content>What is the weather in San Francisco?</ChatMessage.Content>
        </ChatMessage.Bubble>
      </ChatMessage.User>

      <ChatMessage.Assistant {...props}>
        <ChatMessage.Avatar alt="Assistant" fallback="AI" />
        <ChatMessage.Body>
          <TextShimmer>Checking the forecast</TextShimmer>
          <Loader aria-hidden className="text-muted" variant="dots" />
        </ChatMessage.Body>
      </ChatMessage.Assistant>

      <ChatLoader.Skeleton label="Loading response" />
    </div>
  );
}

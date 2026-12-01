// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {ChatConversationProps} from "@vezham/react-pro-v3/chat-conversation";

import {useEffect, useRef} from "react";

import {ChatConversation, ChatMessage} from "@vezham/react-pro-v3";
import {Markdown} from "@vezham/react-pro-v3/markdown";

import {MESSAGES} from "./messages";

export function ScrollButton(props: Partial<Pick<ChatConversationProps, "resize">>) {
  const conversationRef = useRef<HTMLDivElement>(null);

  // Starts the example scrolled up, so the button shows.
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const element = conversationRef.current;

      element?.scrollTo({top: element.scrollHeight - element.clientHeight - 160});
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <ChatConversation {...props}
      ref={conversationRef}
      aria-label="Conversation"
      className="h-[520px]"
      initial="instant"
    >
      <ChatConversation.Content className="max-w-[714px] gap-8 px-4 py-8">
        {MESSAGES.map((message) =>
          message.role === "user" ? (
            <ChatMessage.User key={message.id}>
              <ChatMessage.Bubble>
                <ChatMessage.Content>{message.text}</ChatMessage.Content>
              </ChatMessage.Bubble>
            </ChatMessage.User>
          ) : (
            <ChatMessage.Assistant key={message.id}>
              <ChatMessage.Avatar alt="Assistant" fallback="AI" />
              <ChatMessage.Body>
                <ChatMessage.Content>
                  <Markdown>{message.text}</Markdown>
                </ChatMessage.Content>
              </ChatMessage.Body>
            </ChatMessage.Assistant>
          ),
        )}
      </ChatConversation.Content>
      <ChatConversation.ScrollButton tooltip="Scroll to bottom" />
    </ChatConversation>
  );
}

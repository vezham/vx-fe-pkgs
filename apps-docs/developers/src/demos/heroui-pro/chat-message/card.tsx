// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {ChatMessageAssistantProps} from "@vezham/react-pro-v3/chat-message";

import {Separator} from "@vezham/react-v3";

import {ChainOfThought, ChatMessage, ChatSource, ChatSources, Reasoning} from "@vezham/react-pro-v3";

export function Card(props: Partial<ChatMessageAssistantProps>) {
  return (
    <div className="mx-auto flex w-full max-w-[714px] flex-col gap-8">
      <ChatMessage.User>
        <ChatMessage.Bubble>
          <ChatMessage.Content>What changed in Tailwind CSS v4.0?</ChatMessage.Content>
        </ChatMessage.Bubble>
      </ChatMessage.User>

      <ChatMessage.Assistant {...props}>
        <Reasoning duration="6s">
          <Reasoning.Trigger />
          <Reasoning.Content>
            <ChainOfThought>
              <ChainOfThought.Step status="complete">
                <ChainOfThought.StepTitle>Read the release post</ChainOfThought.StepTitle>
              </ChainOfThought.Step>
              <ChainOfThought.Step status="complete">
                <ChainOfThought.StepTitle>Checked the upgrade guide</ChainOfThought.StepTitle>
              </ChainOfThought.Step>
            </ChainOfThought>
          </Reasoning.Content>
        </Reasoning>
        <ChatMessage.Content>
          Tailwind CSS v4.0 ships a faster engine, CSS-first configuration with @theme, and
          automatic content detection.
        </ChatMessage.Content>
        <Separator className="mt-1" />
        <ChatSources.List>
          <ChatSource href="https://tailwindcss.com/blog/tailwindcss-v4" title="Tailwind – Blog" />
          <ChatSource href="https://tailwindcss.com/docs/upgrade-guide" title="Tailwind – Docs" />
        </ChatSources.List>
      </ChatMessage.Assistant>
    </div>
  );
}

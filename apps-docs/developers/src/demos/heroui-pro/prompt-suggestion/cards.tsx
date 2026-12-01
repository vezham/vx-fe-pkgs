// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {PromptSuggestion} from "@vezham/react-pro-v3";
import type {PromptSuggestionProps} from "@vezham/react-pro-v3/prompt-suggestion";

const EXPLORE_CATEGORY = {
  description: "Planning, updates, and stakeholder communication.",
  label: "At work",
  prompts: [
    {
      description: "Turn rough notes into a clear weekly update.",
      id: "weekly-update",
      title: "Weekly project update",
    },
    {
      description: "Capture decisions, owners, and next steps.",
      id: "meeting-summary",
      title: "Meeting summary",
    },
    {
      description: "Outline milestones, risks, and launch tasks.",
      id: "launch-plan",
      title: "Launch planning",
    },
  ],
};

export function Cards(props: Partial<PromptSuggestionProps>) {
  return (
    <div className="mx-auto w-full max-w-[960px]">
      <PromptSuggestion {...props}>
        <PromptSuggestion.Header>
          <PromptSuggestion.Title>Starter prompts for everyday work</PromptSuggestion.Title>
          <PromptSuggestion.Description>
            Pick one to see what kinds of conversations this template is designed for.
          </PromptSuggestion.Description>
        </PromptSuggestion.Header>
        <PromptSuggestion.Group
          description={EXPLORE_CATEGORY.description}
          label={EXPLORE_CATEGORY.label}
        >
          <PromptSuggestion.Items>
            {EXPLORE_CATEGORY.prompts.map((prompt) => (
              <PromptSuggestion.Item key={prompt.id}>
                <PromptSuggestion.ItemHeader>
                  <PromptSuggestion.ItemTitle>{prompt.title}</PromptSuggestion.ItemTitle>
                  <PromptSuggestion.ItemDescription>
                    {prompt.description}
                  </PromptSuggestion.ItemDescription>
                </PromptSuggestion.ItemHeader>
              </PromptSuggestion.Item>
            ))}
          </PromptSuggestion.Items>
        </PromptSuggestion.Group>
      </PromptSuggestion>
    </div>
  );
}

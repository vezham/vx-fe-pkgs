// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {ModelSelectorProps} from "@vezham/react-pro-v3";

import {useId} from "react";

import {ModelSelector} from "@vezham/react-pro-v3";

import moreModels from "./more-models";

// Example prices per 1M input and output tokens, not real rates.
const prices: Record<string, string> = {
  "claude-fable-5-2": "$12 / $60",
  "claude-haiku-5-5": "$0.50 / $2.50",
  "claude-opus-5-5": "$6 / $30",
  "claude-sonnet-5-5": "$2 / $10",
  "gemini-4-argon": "$4 / $20",
  "gemini-4-flash": "$0.30 / $1.20",
  "gpt-6-1-sol": "$3 / $18",
  "grok-4-7": "$3 / $15",
  "kimi-k3-1-pro": "$1 / $4",
};

export function Composition(props: Partial<ModelSelectorProps>) {
  const unitId = useId();
  const providers = [...new Set(moreModels.map((model) => model.provider))];

  return (
    <ModelSelector {...props} defaultValue="claude-opus-5-5" models={moreModels}>
      <ModelSelector.Trigger />
      <ModelSelector.Popover className="[--model-selector-popover-width:288px]">
        <ModelSelector.Search />
        <ModelSelector.List aria-describedby={unitId}>
          {providers.map((provider) => (
            <ModelSelector.Group key={provider} title={provider}>
              {moreModels
                .filter((model) => model.provider === provider)
                .map((model) => (
                  <ModelSelector.Item key={model.id} model={model}>
                    {prices[model.id]}
                  </ModelSelector.Item>
                ))}
            </ModelSelector.Group>
          ))}
        </ModelSelector.List>
        <p className="text-muted px-2 pt-1 pb-2 text-xs" id={unitId}>
          Price per 1M tokens, input / output
        </p>
        <ModelSelector.Effort />
        <ModelSelector.Detail />
      </ModelSelector.Popover>
    </ModelSelector>
  );
}

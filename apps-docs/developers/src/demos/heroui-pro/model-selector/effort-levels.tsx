// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {ModelSelectorProps} from "@vezham/react-pro-v3";

import {ModelSelector} from "@vezham/react-pro-v3";

import models from "./models";

const providers = [...new Set(models.map((model) => model.provider))];

export function EffortLevels(props: Partial<ModelSelectorProps>) {
  return (
    <ModelSelector {...props} defaultEffort="max" defaultValue="claude-sonnet-5-5" models={models}>
      <ModelSelector.Trigger />
      <ModelSelector.Popover>
        <ModelSelector.List>
          {providers.map((provider) => (
            <ModelSelector.Group key={provider} title={provider}>
              {models
                .filter((model) => model.provider === provider)
                .map((model) => (
                  <ModelSelector.Item key={model.id} model={model} />
                ))}
            </ModelSelector.Group>
          ))}
        </ModelSelector.List>
        <ModelSelector.Effort />
        <ModelSelector.Detail />
      </ModelSelector.Popover>
    </ModelSelector>
  );
}

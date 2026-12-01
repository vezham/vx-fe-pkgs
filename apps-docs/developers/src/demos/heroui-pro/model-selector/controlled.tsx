// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {ModelSelectorProps} from "@vezham/react-pro-v3";

import {useState} from "react";

import {ModelSelector} from "@vezham/react-pro-v3";

import models from "./models";

const providers = [...new Set(models.map((model) => model.provider))];

export function Controlled(props: Partial<ModelSelectorProps>) {
  const [model, setModel] = useState("claude-opus-5-5");
  const [effort, setEffort] = useState("high");
  const selected = models.find((item) => item.id === model);
  const level = selected?.efforts?.find((item) => item.id === effort);

  return (
    <div className="flex flex-col items-center gap-3">
      <ModelSelector {...props}
        effort={effort}
        models={models}
        value={model}
        onChange={setModel}
        onEffortChange={setEffort}
      >
        <ModelSelector.Trigger />
        <ModelSelector.Popover>
          <ModelSelector.List>
            {providers.map((provider) => (
              <ModelSelector.Group key={provider} title={provider}>
                {models
                  .filter((item) => item.provider === provider)
                  .map((item) => (
                    <ModelSelector.Item key={item.id} model={item} />
                  ))}
              </ModelSelector.Group>
            ))}
          </ModelSelector.List>
          <ModelSelector.Effort />
          <ModelSelector.Detail />
        </ModelSelector.Popover>
      </ModelSelector>
      <p className="text-muted text-sm">
        {selected?.name}
        {level ? ` · ${level.label}` : null}
      </p>
    </div>
  );
}

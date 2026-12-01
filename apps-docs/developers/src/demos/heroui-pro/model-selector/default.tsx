// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {Microphone, Plus} from "@gravity-ui/icons";
import {useState} from "react";

import {ModelSelector, PromptInput} from "@vezham/react-pro-v3";
import type {ModelSelectorProps} from "@vezham/react-pro-v3";

import models from "./models";

const providers = [...new Set(models.map((model) => model.provider))];

export function Default(props: Partial<ModelSelectorProps>) {
  const [value, setValue] = useState("");

  return (
    <div className="w-full max-w-[640px]">
      <PromptInput value={value} onSubmit={() => setValue("")} onValueChange={setValue}>
        <PromptInput.Shell>
          <PromptInput.Content>
            <PromptInput.TextArea placeholder="Ask anything" />
          </PromptInput.Content>
          <PromptInput.Toolbar>
            <PromptInput.ToolbarStart>
              <PromptInput.Action aria-label="Add files" tooltip="Add files">
                <Plus className="size-4" />
              </PromptInput.Action>
            </PromptInput.ToolbarStart>
            <PromptInput.ToolbarEnd>
              <ModelSelector {...props} defaultEffort="ultra" defaultValue="claude-opus-5-5" models={models}>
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
              <PromptInput.Action aria-label="Dictate" tooltip="Dictate">
                <Microphone className="size-4" />
              </PromptInput.Action>
              <PromptInput.Send />
            </PromptInput.ToolbarEnd>
          </PromptInput.Toolbar>
        </PromptInput.Shell>
      </PromptInput>
    </div>
  );
}

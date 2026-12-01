// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {ArrowUp, Paperclip} from "@gravity-ui/icons";
import {useState} from "react";

import {ChatAttachmentInput, ModelSelector, PromptInput} from "@vezham/react-pro-v3";
import type {PromptInputProps} from "@vezham/react-pro-v3";

import models from "../model-selector/models";

import {DemoAttachmentPreviews} from "./attachments";
import {useDemoAttachments} from "./attachments.utils";

export function Secondary(props: Partial<Pick<PromptInputProps, "isDisabled" | "size" | "variant" | "layout">>) {
  const {attachments, clearAttachments, handleFilesSelected, removeAttachment} =
    useDemoAttachments();
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    setValue("");
    clearAttachments();
  };

  return (
    <div className="w-full max-w-[640px]">
      <PromptInput
        value={value}
        variant="secondary"
        onSubmit={handleSubmit}
        onValueChange={setValue}
        {...props}
      >
        <ChatAttachmentInput onFilesSelected={handleFilesSelected}>
          <ChatAttachmentInput.Dropzone
            render={(dropzoneProps) => (
              <PromptInput.Shell {...dropzoneProps}>
                <PromptInput.Content>
                  <DemoAttachmentPreviews attachments={attachments} onRemove={removeAttachment} />
                  <PromptInput.TextArea placeholder="What do you want to know?" />
                </PromptInput.Content>
                <PromptInput.Toolbar>
                  <PromptInput.ToolbarStart>
                    <ChatAttachmentInput.Trigger
                      render={(triggerProps) => (
                        <PromptInput.Action
                          {...triggerProps}
                          aria-label="Attach file"
                          tooltip="Attach file"
                          variant="outline"
                        >
                          <Paperclip className="size-4" />
                        </PromptInput.Action>
                      )}
                    />
                  </PromptInput.ToolbarStart>
                  <PromptInput.ToolbarEnd>
                    <ModelSelector defaultValue="claude-opus-5-5" models={models} />
                    <PromptInput.Send>
                      <ArrowUp className="size-4" />
                    </PromptInput.Send>
                  </PromptInput.ToolbarEnd>
                </PromptInput.Toolbar>
              </PromptInput.Shell>
            )}
          />
        </ChatAttachmentInput>
        <PromptInput.Footer>Secondary surface with default background tokens.</PromptInput.Footer>
      </PromptInput>
    </div>
  );
}

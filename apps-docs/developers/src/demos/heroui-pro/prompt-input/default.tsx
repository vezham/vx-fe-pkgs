// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {ArrowUp, Paperclip} from "@gravity-ui/icons";
import {useState} from "react";

import {ChatAttachmentInput, ModelSelector, PromptInput} from "@vezham/react-pro-v3";
import type {PromptInputProps} from "@vezham/react-pro-v3";

import models from "../model-selector/models";

import {DemoAttachmentPreviews} from "./attachments";
import {useDemoAttachments} from "./attachments.utils";

export function Default(props: Partial<PromptInputProps>) {
  const {attachments, clearAttachments, handleFilesSelected, removeAttachment} =
    useDemoAttachments();
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    setValue("");
    clearAttachments();
  };

  return (
    <div className="w-full max-w-[640px]">
      <PromptInput {...props} value={value} onSubmit={handleSubmit} onValueChange={setValue}>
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
        <PromptInput.Footer>AI can make mistakes. Check important info.</PromptInput.Footer>
      </PromptInput>
    </div>
  );
}

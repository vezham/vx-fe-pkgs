// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {Label} from "@vezham/react-v3";

import {ContextMenu} from "@vezham/react-pro-v3";
import type {ContextMenuProps} from "@vezham/react-pro-v3";

function TriggerLabel({isDisabled = true}: Partial<Pick<ContextMenuProps, "isDisabled">>) {
  return <>Right-click here{isDisabled && " (disabled)"}</>;
}

export function Disabled(props: Partial<Pick<ContextMenuProps, "isDisabled">>) {
  return (
    <ContextMenu isDisabled {...props}>
      <ContextMenu.Trigger>
        <div className="border-border text-muted flex h-48 w-80 items-center justify-center rounded-xl border border-dashed text-sm select-none">
          <TriggerLabel {...props} />
        </div>
      </ContextMenu.Trigger>
      <ContextMenu.Popover>
        <ContextMenu.Menu>
          <ContextMenu.Item id="action-1" textValue="Action 1">
            <Label>Action 1</Label>
          </ContextMenu.Item>
        </ContextMenu.Menu>
      </ContextMenu.Popover>
    </ContextMenu>
  );
}

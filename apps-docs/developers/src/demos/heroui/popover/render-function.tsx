// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import type {PopoverContentProps} from "@vezham/react-v3";

import {Button, Popover} from "@vezham/react-v3";

export function RenderFunction(props: Partial<PopoverContentProps>) {
  return (
    <div className="flex items-center gap-4">
      <Popover>
        <Button>Click me</Button>
        <Popover.Content {...props}
          className="max-w-64"
          render={(renderProps) => <div {...renderProps} data-custom="foo" />}
        >
          <Popover.Dialog>
            <Popover.Heading>Popover Title</Popover.Heading>
            <p className="mt-2 text-sm text-muted">
              This is the popover content. You can put any content here.
            </p>
          </Popover.Dialog>
        </Popover.Content>
      </Popover>
    </div>
  );
}

// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import type {InputGroupProps} from "@vezham/react-v3";

import {Envelope} from "@gravity-ui/icons";
import {InputGroup, Label, TextField} from "@vezham/react-v3";

export function CustomStyles(props: Partial<InputGroupProps>) {
  return (
    <TextField className="w-full max-w-xs" name="email">
      <Label>Work email</Label>
      <InputGroup {...props} className="rounded-xl border border-border/80 bg-default shadow-sm">
        <InputGroup.Prefix>
          <Envelope className="size-4 text-muted" />
        </InputGroup.Prefix>
        <InputGroup.Input placeholder="you@company.com" />
      </InputGroup>
    </TextField>
  );
}

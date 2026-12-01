// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import {Envelope} from "@gravity-ui/icons";
import {InputGroup, Label, TextField} from "@vezham/react-v3";
import type {InputGroupProps} from "@vezham/react-v3";

export function Default(props: Partial<InputGroupProps>) {
  return (
    <TextField className="w-full max-w-[280px]" name="email">
      <Label>Email address</Label>
      <InputGroup {...props}>
        <InputGroup.Prefix>
          <Envelope className="size-4 text-muted" />
        </InputGroup.Prefix>
        <InputGroup.Input className="w-full max-w-[280px]" placeholder="name@email.com" />
      </InputGroup>
    </TextField>
  );
}

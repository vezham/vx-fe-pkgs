// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import type {InputGroupProps} from "@vezham/react-v3";

import {InputGroup, Label, TextField} from "@vezham/react-v3";

export function WithTextSuffix(props: Partial<InputGroupProps>) {
  return (
    <TextField className="w-full max-w-[280px]" defaultValue="heroui" name="website">
      <Label>Website</Label>
      <InputGroup {...props}>
        <InputGroup.Input className="w-full max-w-[280px]" />
        <InputGroup.Suffix>.com</InputGroup.Suffix>
      </InputGroup>
    </TextField>
  );
}

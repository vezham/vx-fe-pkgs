// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import type {TextFieldProps} from "@vezham/react-v3";

import {Input, Label, TextField} from "@vezham/react-v3";

export function Basic(props: TextFieldProps) {
  return (
    <TextField {...props} className="w-full max-w-64" name="email" type="email">
      <Label>Email</Label>
      <Input placeholder="Enter your email" />
    </TextField>
  );
}

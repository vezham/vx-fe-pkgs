// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {FieldError, Input, Label, TextField} from "@vezham/react-v3";
import type {TextFieldProps} from "@vezham/react-v3";

export function FullWidth(props: Partial<Pick<TextFieldProps, "variant" | "isDisabled" | "isReadOnly">>) {
  return (
    <div className="w-[400px] space-y-4">
      <TextField {...props} fullWidth name="name">
        <Label>Your name</Label>
        <Input placeholder="John" />
      </TextField>
      <TextField {...props} fullWidth isInvalid isRequired name="password" type="password">
        <Label>Password</Label>
        <Input />
        <FieldError>Password must be longer than 8 characters</FieldError>
      </TextField>
    </div>
  );
}

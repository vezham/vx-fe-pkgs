// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Description, Input, Label, TextField} from "@vezham/react-v3";
import type {TextFieldProps} from "@vezham/react-v3";

export function WithDescription(props: Partial<Pick<TextFieldProps, "variant" | "isDisabled" | "isInvalid" | "isReadOnly" | "isRequired">>) {
  return (
    <TextField {...props} className="w-full max-w-64" name="username">
      <Label>Username</Label>
      <Input placeholder="Enter username" />
      <Description>Choose a unique username for your account</Description>
    </TextField>
  );
}

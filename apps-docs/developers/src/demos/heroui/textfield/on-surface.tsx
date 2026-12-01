// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Description, Input, Label, Surface, TextArea, TextField} from "@vezham/react-v3";
import type {TextFieldProps} from "@vezham/react-v3";

export function OnSurface(props: Partial<Pick<TextFieldProps, "isDisabled" | "isInvalid" | "isReadOnly" | "isRequired">>) {
  return (
    <Surface className="flex w-full min-w-[340px] flex-col gap-4 rounded-3xl p-6">
      <TextField {...props} name="name" variant="secondary">
        <Label>Your name</Label>
        <Input className="w-full" placeholder="John" />
        <Description>We'll never share this with anyone else</Description>
      </TextField>
      <TextField {...props} name="email" type="email" variant="secondary">
        <Label>Email</Label>
        <Input className="w-full" placeholder="john@example.com" />
      </TextField>
      <TextField {...props} name="bio" variant="secondary">
        <Label>Bio</Label>
        <TextArea className="w-full" placeholder="Tell us about yourself..." rows={4} />
        <Description>Minimum 4 rows</Description>
      </TextField>
    </Surface>
  );
}

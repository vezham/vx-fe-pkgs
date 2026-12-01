// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {ColorField, FieldError, Label} from "@vezham/react-v3";
import type {ColorFieldProps} from "@vezham/react-v3";

export function Invalid(props: Partial<Pick<ColorFieldProps, "colorSpace" | "channel" | "isDisabled" | "isReadOnly">>) {
  return (
    <div className="flex flex-col gap-4">
      <ColorField {...props} isInvalid isRequired className="w-[280px]" name="color">
        <Label>Color</Label>
        <ColorField.Group>
          <ColorField.Input placeholder="#000000" />
        </ColorField.Group>
        <FieldError>Please enter a valid hex color</FieldError>
      </ColorField>
      <ColorField {...props} isInvalid className="w-[280px]" name="invalid-color">
        <Label>Background Color</Label>
        <ColorField.Group>
          <ColorField.Input defaultValue="not-a-color" />
        </ColorField.Group>
        <FieldError>Invalid color format. Use hex (e.g., #FF5733)</FieldError>
      </ColorField>
    </div>
  );
}

// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {ColorField, Description, Label} from "@vezham/react-v3";
import type {ColorFieldProps} from "@vezham/react-v3";

export function WithDescription(props: Partial<Pick<ColorFieldProps, "colorSpace" | "channel" | "isDisabled" | "isInvalid" | "isReadOnly" | "isRequired">>) {
  return (
    <div className="flex flex-col gap-4">
      <ColorField {...props} className="w-[280px]" defaultValue="#3B82F6" name="color">
        <Label>Primary Color</Label>
        <ColorField.Group>
          <ColorField.Input />
        </ColorField.Group>
        <Description>Enter your brand's primary color</Description>
      </ColorField>
      <ColorField {...props} className="w-[280px]" defaultValue="#F59E0B" name="accent-color">
        <Label>Accent Color</Label>
        <ColorField.Group>
          <ColorField.Input />
        </ColorField.Group>
        <Description>Used for highlights and CTAs</Description>
      </ColorField>
    </div>
  );
}

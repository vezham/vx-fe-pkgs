// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {ColorField, Label} from "@vezham/react-v3";
import type {ColorFieldProps} from "@vezham/react-v3";

export function Variants(props: Partial<Pick<ColorFieldProps, "colorSpace" | "channel" | "isDisabled" | "isInvalid" | "isReadOnly" | "isRequired">>) {
  return (
    <div className="flex flex-col gap-4">
      <ColorField {...props} className="w-[280px]" defaultValue="#0485F7" name="primary-color">
        <Label>Primary variant</Label>
        <ColorField.Group variant="primary">
          <ColorField.Input />
        </ColorField.Group>
      </ColorField>
      <ColorField {...props} className="w-[280px]" defaultValue="#F43F5E" name="secondary-color">
        <Label>Secondary variant</Label>
        <ColorField.Group variant="secondary">
          <ColorField.Input />
        </ColorField.Group>
      </ColorField>
    </div>
  );
}

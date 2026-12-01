// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {ColorField, Label} from "@vezham/react-v3";
import type {ColorFieldProps} from "@vezham/react-v3";

export function FullWidth(props: Partial<Pick<ColorFieldProps, "colorSpace" | "channel" | "isDisabled" | "isInvalid" | "isReadOnly" | "isRequired">>) {
  return (
    <div className="w-[400px] space-y-4">
      <ColorField {...props} fullWidth defaultValue="#10B981" name="color">
        <Label>Brand Color</Label>
        <ColorField.Group>
          <ColorField.Input />
        </ColorField.Group>
      </ColorField>
      <ColorField {...props} fullWidth defaultValue="#8B5CF6" name="color-with-suffix">
        <Label>Theme Color</Label>
        <ColorField.Group>
          <ColorField.Input />
        </ColorField.Group>
      </ColorField>
    </div>
  );
}

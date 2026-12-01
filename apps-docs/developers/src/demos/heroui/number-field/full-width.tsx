// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Label, NumberField} from "@vezham/react-v3";
import type {NumberFieldProps} from "@vezham/react-v3";

export function FullWidth(props: Partial<Pick<NumberFieldProps, "variant" | "isDisabled" | "isInvalid" | "isReadOnly">>) {
  return (
    <div className="w-[400px] space-y-4">
      <NumberField {...props} fullWidth defaultValue={1024} minValue={0} name="width">
        <Label>Width</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input />
          <NumberField.IncrementButton />
        </NumberField.Group>
      </NumberField>
    </div>
  );
}

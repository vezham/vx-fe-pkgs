// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Label, ListBox, Select} from "@vezham/react-v3";
import type {SelectProps} from "@vezham/react-v3";

export function FullWidth(props: Partial<Pick<SelectProps<object>, "variant" | "isDisabled" | "isRequired" | "isInvalid">>) {
  return (
    <div className="w-[400px] space-y-4">
      <Select fullWidth placeholder="Select one" {...props}>
        <Label>Favorite Animal</Label>
        <Select.Trigger>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover>
          <ListBox>
            <ListBox.Item id="cat" textValue="Cat">
              Cat
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="dog" textValue="Dog">
              Dog
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="bird" textValue="Bird">
              Bird
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Select.Popover>
      </Select>
    </div>
  );
}

// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Input, Label} from "@vezham/react-v3";
import type {LabelProps} from "@vezham/react-v3";

export function CustomStyles(props: LabelProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-semibold tracking-wide text-accent uppercase" htmlFor="repo" {...props}>
        Repository
      </Label>
      <Input className="w-64 bg-field" id="repo" placeholder="heroui/react" />
    </div>
  );
}

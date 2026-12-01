// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Input} from "@vezham/react-v3";
import type {InputProps} from "@vezham/react-v3";

export function Variants(props: Partial<Pick<InputProps, "disabled">>) {
  return (
    <div className="flex w-[240px] flex-col gap-2">
      <Input {...props} fullWidth placeholder="Primary input" variant="primary" />
      <Input {...props} fullWidth placeholder="Secondary input" variant="secondary" />
    </div>
  );
}

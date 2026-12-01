// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Input} from "@vezham/react-v3";
import type {InputProps} from "@vezham/react-v3";

export function FullWidth(props: Partial<Pick<InputProps, "variant" | "disabled">>) {
  return (
    <div className="w-[400px] space-y-3">
      <Input {...props} fullWidth placeholder="Full width input" />
    </div>
  );
}

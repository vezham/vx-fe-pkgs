// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Heart} from "@gravity-ui/icons";
import {ToggleButton} from "@vezham/react-v3";
import type {ToggleButtonProps} from "@vezham/react-v3";

export function Variants(props: Partial<Pick<ToggleButtonProps, "size" | "isDisabled">>) {
  return (
    <div className="flex items-center gap-3">
      <ToggleButton {...props}>
        <Heart />
        Default
      </ToggleButton>
      <ToggleButton {...props} variant="ghost">
        <Heart />
        Ghost
      </ToggleButton>
    </div>
  );
}

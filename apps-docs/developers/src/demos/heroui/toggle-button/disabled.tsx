// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Heart, HeartFill} from "@gravity-ui/icons";
import {ToggleButton} from "@vezham/react-v3";
import type {ToggleButtonProps} from "@vezham/react-v3";

export function Disabled(props: Partial<Pick<ToggleButtonProps, "variant" | "size">>) {
  return (
    <div className="flex items-center gap-3">
      <ToggleButton {...props} isDisabled>
        <Heart />
        Like
      </ToggleButton>
      <ToggleButton {...props} defaultSelected isDisabled>
        <HeartFill />
        Like
      </ToggleButton>
    </div>
  );
}

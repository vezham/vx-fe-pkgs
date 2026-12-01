// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Heart} from "@gravity-ui/icons";
import {ToggleButton} from "@vezham/react-v3";
import type {ToggleButtonProps} from "@vezham/react-v3";

export function Sizes(props: Partial<Pick<ToggleButtonProps, "variant" | "isDisabled">>) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <ToggleButton {...props} size="sm">
          <Heart />
          Small
        </ToggleButton>
        <ToggleButton {...props} size="md">
          <Heart />
          Medium
        </ToggleButton>
        <ToggleButton {...props} size="lg">
          <Heart />
          Large
        </ToggleButton>
      </div>
      <div className="flex items-center gap-3">
        <ToggleButton {...props} isIconOnly aria-label="Like" size="sm">
          <Heart />
        </ToggleButton>
        <ToggleButton {...props} isIconOnly aria-label="Like" size="md">
          <Heart />
        </ToggleButton>
        <ToggleButton {...props} isIconOnly aria-label="Like" size="lg">
          <Heart />
        </ToggleButton>
      </div>
    </div>
  );
}

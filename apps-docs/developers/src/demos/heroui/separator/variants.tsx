// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Separator} from "@vezham/react-v3";
import type {SeparatorProps} from "@vezham/react-v3";

export function Variants(props: SeparatorProps) {
  return (
    <div className="flex max-w-md flex-col items-center gap-3">
      <div>Default Variant</div>
      <Separator variant="default" {...props} />
      <div>Secondary Variant</div>
      <Separator variant="secondary" {...props} />
      <div>Tertiary Variant</div>
      <Separator variant="tertiary" {...props} />
    </div>
  );
}

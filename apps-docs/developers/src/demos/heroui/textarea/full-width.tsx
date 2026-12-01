// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {TextArea} from "@vezham/react-v3";
import type {TextAreaProps} from "@vezham/react-v3";

export function FullWidth(props: Partial<Pick<TextAreaProps, "variant" | "disabled">>) {
  return (
    <div className="w-[400px] space-y-3">
      <TextArea {...props} fullWidth placeholder="Full width textarea" />
    </div>
  );
}

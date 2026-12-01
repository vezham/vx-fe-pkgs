// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Surface, TextArea} from "@vezham/react-v3";
import type {TextAreaProps} from "@vezham/react-v3";

export function OnSurface(props: Partial<Pick<TextAreaProps, "disabled">>) {
  return (
    <Surface className="w-full rounded-3xl p-6">
      <TextArea {...props}
        className="w-full min-w-[280px]"
        placeholder="Describe your product"
        variant="secondary"
      />
    </Surface>
  );
}

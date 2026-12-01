// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {ProgressBar} from "@vezham/react-v3";
import type {ProgressBarProps} from "@vezham/react-v3";

export function WithoutLabel(props: Partial<Pick<ProgressBarProps, "value" | "color" | "size" | "isIndeterminate">>) {
  return (
    <ProgressBar {...props} aria-label="Loading progress" className="w-64" value={props.value ?? 45}>
      <ProgressBar.Track>
        <ProgressBar.Fill />
      </ProgressBar.Track>
    </ProgressBar>
  );
}

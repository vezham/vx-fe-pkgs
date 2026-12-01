// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Label, ProgressCircle} from "@vezham/react-v3";
import type {ProgressCircleProps} from "@vezham/react-v3";

export function WithLabel(props: Partial<Pick<ProgressCircleProps, "value" | "color" | "size" | "isIndeterminate">>) {
  return (
    <div className="flex items-center gap-3">
      <ProgressCircle {...props} aria-label="Loading" value={props.value ?? 75}>
        <ProgressCircle.Track>
          <ProgressCircle.TrackCircle />
          <ProgressCircle.FillCircle />
        </ProgressCircle.Track>
      </ProgressCircle>
      <Label>75% Complete</Label>
    </div>
  );
}

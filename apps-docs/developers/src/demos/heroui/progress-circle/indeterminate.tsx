// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {ProgressCircle} from "@vezham/react-v3";
import type {ProgressCircleProps} from "@vezham/react-v3";

export function Indeterminate(props: Partial<Pick<ProgressCircleProps, "color" | "size">>) {
  return (
    <ProgressCircle {...props} isIndeterminate aria-label="Loading">
      <ProgressCircle.Track>
        <ProgressCircle.TrackCircle />
        <ProgressCircle.FillCircle />
      </ProgressCircle.Track>
    </ProgressCircle>
  );
}

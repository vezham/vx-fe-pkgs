// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import type {ProgressCircleProps} from "@vezham/react-v3";

import {ProgressCircle} from "@vezham/react-v3";

export function Basic(props: ProgressCircleProps) {
  return (
    <ProgressCircle {...props} aria-label="Loading">
      <ProgressCircle.Track>
        <ProgressCircle.TrackCircle />
        <ProgressCircle.FillCircle />
      </ProgressCircle.Track>
    </ProgressCircle>
  );
}

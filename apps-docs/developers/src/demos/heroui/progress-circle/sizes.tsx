// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {ProgressCircle} from "@vezham/react-v3";
import type {ProgressCircleProps} from "@vezham/react-v3";

export function Sizes(props: Partial<Pick<ProgressCircleProps, "color" | "isIndeterminate">>) {
  return (
    <div className="flex items-center gap-6">
      <ProgressCircle {...props} aria-label="Loading" size="sm" value={40}>
        <ProgressCircle.Track>
          <ProgressCircle.TrackCircle />
          <ProgressCircle.FillCircle />
        </ProgressCircle.Track>
      </ProgressCircle>
      <ProgressCircle {...props} aria-label="Loading" size="md" value={60}>
        <ProgressCircle.Track>
          <ProgressCircle.TrackCircle />
          <ProgressCircle.FillCircle />
        </ProgressCircle.Track>
      </ProgressCircle>
      <ProgressCircle {...props} aria-label="Loading" size="lg" value={80}>
        <ProgressCircle.Track>
          <ProgressCircle.TrackCircle />
          <ProgressCircle.FillCircle />
        </ProgressCircle.Track>
      </ProgressCircle>
    </div>
  );
}

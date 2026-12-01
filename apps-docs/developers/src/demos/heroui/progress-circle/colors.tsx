// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {ProgressCircle} from "@vezham/react-v3";
import type {ProgressCircleProps} from "@vezham/react-v3";

export function Colors(props: Partial<Pick<ProgressCircleProps, "value" | "size" | "isIndeterminate">>) {
  return (
    <div className="flex items-center gap-6">
      <ProgressCircle {...props} aria-label="Default" color="default" value={props.value ?? 60}>
        <ProgressCircle.Track>
          <ProgressCircle.TrackCircle />
          <ProgressCircle.FillCircle />
        </ProgressCircle.Track>
      </ProgressCircle>
      <ProgressCircle {...props} aria-label="Accent" color="accent" value={props.value ?? 60}>
        <ProgressCircle.Track>
          <ProgressCircle.TrackCircle />
          <ProgressCircle.FillCircle />
        </ProgressCircle.Track>
      </ProgressCircle>
      <ProgressCircle {...props} aria-label="Success" color="success" value={props.value ?? 60}>
        <ProgressCircle.Track>
          <ProgressCircle.TrackCircle />
          <ProgressCircle.FillCircle />
        </ProgressCircle.Track>
      </ProgressCircle>
      <ProgressCircle {...props} aria-label="Warning" color="warning" value={props.value ?? 60}>
        <ProgressCircle.Track>
          <ProgressCircle.TrackCircle />
          <ProgressCircle.FillCircle />
        </ProgressCircle.Track>
      </ProgressCircle>
      <ProgressCircle {...props} aria-label="Danger" color="danger" value={props.value ?? 60}>
        <ProgressCircle.Track>
          <ProgressCircle.TrackCircle />
          <ProgressCircle.FillCircle />
        </ProgressCircle.Track>
      </ProgressCircle>
    </div>
  );
}

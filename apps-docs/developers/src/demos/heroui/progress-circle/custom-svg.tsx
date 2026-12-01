// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {ProgressCircle} from "@vezham/react-v3";
import type {ProgressCircleProps} from "@vezham/react-v3";

export function CustomSvg(props: Partial<Pick<ProgressCircleProps, "value" | "color" | "size" | "isIndeterminate">>) {
  return (
    <div className="flex items-end gap-6">
      <ProgressCircle {...props} aria-label="Thin circle" value={props.value ?? 60}>
        <ProgressCircle.Track strokeWidth={2} viewBox="0 0 36 36">
          <ProgressCircle.TrackCircle cx={18} cy={18} r={17} strokeWidth={2} />
          <ProgressCircle.FillCircle cx={18} cy={18} r={17} strokeWidth={2} />
        </ProgressCircle.Track>
      </ProgressCircle>

      <ProgressCircle {...props} aria-label="Default circle" value={props.value ?? 60}>
        <ProgressCircle.Track>
          <ProgressCircle.TrackCircle />
          <ProgressCircle.FillCircle />
        </ProgressCircle.Track>
      </ProgressCircle>

      <ProgressCircle {...props} aria-label="Thick circle" value={props.value ?? 60}>
        <ProgressCircle.Track strokeWidth={6} viewBox="0 0 36 36">
          <ProgressCircle.TrackCircle cx={18} cy={18} r={15} strokeWidth={6} />
          <ProgressCircle.FillCircle cx={18} cy={18} r={15} strokeWidth={6} />
        </ProgressCircle.Track>
      </ProgressCircle>
    </div>
  );
}

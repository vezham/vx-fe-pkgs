// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Meter} from "@vezham/react-v3";
import type {MeterProps} from "@vezham/react-v3";

export function WithoutLabel(props: Partial<Pick<MeterProps, "value" | "color" | "size">>) {
  return (
    <Meter {...props} aria-label="Storage usage" className="w-64" value={props.value ?? 45}>
      <Meter.Track>
        <Meter.Fill />
      </Meter.Track>
    </Meter>
  );
}

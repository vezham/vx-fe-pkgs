// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Label, Meter} from "@vezham/react-v3";
import type {MeterProps} from "@vezham/react-v3";

export function Sizes(props: Partial<Pick<MeterProps, "value">>) {
  return (
    <div className="flex w-64 flex-col gap-6">
      <Meter {...props} color="success" size="sm" value={props.value ?? 40}>
        <Label>Small</Label>
        <Meter.Output />
        <Meter.Track>
          <Meter.Fill />
        </Meter.Track>
      </Meter>
      <Meter {...props} color="accent" size="md" value={props.value ?? 60}>
        <Label>Medium</Label>
        <Meter.Output />
        <Meter.Track>
          <Meter.Fill />
        </Meter.Track>
      </Meter>
      <Meter {...props} color="warning" size="lg" value={props.value ?? 80}>
        <Label>Large</Label>
        <Meter.Output />
        <Meter.Track>
          <Meter.Fill />
        </Meter.Track>
      </Meter>
    </div>
  );
}

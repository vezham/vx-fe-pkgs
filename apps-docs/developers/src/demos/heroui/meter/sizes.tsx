// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Label, Meter} from "@vezham/react-v3";
import type {MeterProps} from "@vezham/react-v3";

export function Sizes(props: Partial<Pick<MeterProps, "value">>) {
  return (
    <div className="flex w-64 flex-col gap-6">
      <Meter color="success" size="sm" value={40} {...props}>
        <Label>Small</Label>
        <Meter.Output />
        <Meter.Track>
          <Meter.Fill />
        </Meter.Track>
      </Meter>
      <Meter color="accent" size="md" value={60} {...props}>
        <Label>Medium</Label>
        <Meter.Output />
        <Meter.Track>
          <Meter.Fill />
        </Meter.Track>
      </Meter>
      <Meter color="warning" size="lg" value={80} {...props}>
        <Label>Large</Label>
        <Meter.Output />
        <Meter.Track>
          <Meter.Fill />
        </Meter.Track>
      </Meter>
    </div>
  );
}

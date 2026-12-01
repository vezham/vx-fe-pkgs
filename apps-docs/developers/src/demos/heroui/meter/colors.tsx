// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Label, Meter} from "@vezham/react-v3";
import type {MeterProps} from "@vezham/react-v3";

export function Colors(props: Partial<Pick<MeterProps, "value" | "size">>) {
  return (
    <div className="flex w-64 flex-col gap-6">
      <Meter {...props} color="default" value={props.value ?? 50}>
        <Label>Default</Label>
        <Meter.Output />
        <Meter.Track>
          <Meter.Fill />
        </Meter.Track>
      </Meter>
      <Meter {...props} color="accent" value={props.value ?? 50}>
        <Label>Accent</Label>
        <Meter.Output />
        <Meter.Track>
          <Meter.Fill />
        </Meter.Track>
      </Meter>
      <Meter {...props} color="success" value={props.value ?? 50}>
        <Label>Success</Label>
        <Meter.Output />
        <Meter.Track>
          <Meter.Fill />
        </Meter.Track>
      </Meter>
      <Meter {...props} color="warning" value={props.value ?? 50}>
        <Label>Warning</Label>
        <Meter.Output />
        <Meter.Track>
          <Meter.Fill />
        </Meter.Track>
      </Meter>
      <Meter {...props} color="danger" value={props.value ?? 50}>
        <Label>Danger</Label>
        <Meter.Output />
        <Meter.Track>
          <Meter.Fill />
        </Meter.Track>
      </Meter>
    </div>
  );
}

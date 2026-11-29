// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import type {MeterProps} from "@vezham/react-v3";

import {Label, Meter} from "@vezham/react-v3";

export function Basic(props: MeterProps) {
  return (
    <Meter {...props} aria-label="Storage" className="w-64">
      <Label>Storage</Label>
      <Meter.Output />
      <Meter.Track>
        <Meter.Fill />
      </Meter.Track>
    </Meter>
  );
}

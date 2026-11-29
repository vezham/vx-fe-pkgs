// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import type {ProgressBarProps} from "@vezham/react-v3";

import {Label, ProgressBar} from "@vezham/react-v3";

export function Basic(props: ProgressBarProps) {
  return (
    <ProgressBar {...props} aria-label="Loading" className="w-64">
      <Label>Loading</Label>
      <ProgressBar.Output />
      <ProgressBar.Track>
        <ProgressBar.Fill />
      </ProgressBar.Track>
    </ProgressBar>
  );
}

// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import type {SpinnerProps} from "@vezham/react-v3";

import {Spinner} from "@vezham/react-v3";

export function SpinnerBasic(props: SpinnerProps) {
  return (
    <div className="flex items-center gap-4">
      <Spinner {...props} />
    </div>
  );
}

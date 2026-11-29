// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import type {TextAreaProps} from "@vezham/react-v3";

import {TextArea} from "@vezham/react-v3";

export function Basic(props: TextAreaProps) {
  return (
    <TextArea
      {...props}
      aria-label="Quick project update"
      className="h-32 w-96"
      placeholder="Share a quick project update..."
    />
  );
}

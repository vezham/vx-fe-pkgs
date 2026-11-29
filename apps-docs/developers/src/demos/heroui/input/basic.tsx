// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import type {InputProps} from "@vezham/react-v3";

import {Input} from "@vezham/react-v3";

export function Basic(props: InputProps) {
  return <Input {...props} aria-label="Name" className="w-64" placeholder="Enter your name" />;
}

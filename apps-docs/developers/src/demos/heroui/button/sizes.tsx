// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Button} from "@vezham/react-v3";
import type {ButtonProps} from "@vezham/react-v3";

export function Sizes(props: ButtonProps) {
  return (
    <div className="flex items-center gap-3">
      <Button size="sm" {...props}>Small</Button>
      <Button size="md" {...props}>Medium</Button>
      <Button size="lg" {...props}>Large</Button>
    </div>
  );
}

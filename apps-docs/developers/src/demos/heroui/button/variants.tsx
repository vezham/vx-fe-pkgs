// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Button} from "@vezham/react-v3";
import type {ButtonProps} from "@vezham/react-v3";

export function Variants(props: ButtonProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <Button {...props}>Primary</Button>
      <Button variant="secondary" {...props}>Secondary</Button>
      <Button variant="tertiary" {...props}>Tertiary</Button>
      <Button variant="outline" {...props}>Outline</Button>
      <Button variant="ghost" {...props}>Ghost</Button>
      <Button variant="danger" {...props}>Danger</Button>
      <Button variant="danger-soft" {...props}>Danger Soft</Button>
    </div>
  );
}

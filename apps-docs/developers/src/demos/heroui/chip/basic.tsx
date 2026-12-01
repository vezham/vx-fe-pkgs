// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Chip} from "@vezham/react-v3";
import type {ChipProps} from "@vezham/react-v3";

export function ChipBasic(props: ChipProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Chip {...props}>Default</Chip>
      <Chip color="accent" {...props}>Accent</Chip>
      <Chip color="success" {...props}>Success</Chip>
      <Chip color="warning" {...props}>Warning</Chip>
      <Chip color="danger" {...props}>Danger</Chip>
    </div>
  );
}

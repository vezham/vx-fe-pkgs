// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Chip} from "@vezham/react-v3";
import type {ChipProps} from "@vezham/react-v3";

export function CustomStyles(props: ChipProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Chip className="rounded-full bg-default-soft px-3 text-default-soft-foreground" {...props}>Draft</Chip>
      <Chip className="rounded-full bg-warning-soft px-3 text-warning-soft-foreground" {...props}>
        In review
      </Chip>
      <Chip className="rounded-full bg-success-soft px-3 text-success-soft-foreground" {...props}>
        Published
      </Chip>
    </div>
  );
}

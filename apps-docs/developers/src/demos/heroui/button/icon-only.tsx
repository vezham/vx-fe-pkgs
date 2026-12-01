// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Ellipsis, Gear, TrashBin} from "@gravity-ui/icons";
import {Button} from "@vezham/react-v3";
import type {ButtonProps} from "@vezham/react-v3";

export function IconOnly(props: ButtonProps) {
  return (
    <div className="flex gap-3">
      <Button isIconOnly aria-label="More options" variant="tertiary" {...props}>
        <Ellipsis />
      </Button>
      <Button isIconOnly aria-label="Settings" variant="secondary" {...props}>
        <Gear />
      </Button>
      <Button isIconOnly aria-label="Delete" variant="danger" {...props}>
        <TrashBin />
      </Button>
    </div>
  );
}

// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Envelope, Globe, Plus, TrashBin} from "@gravity-ui/icons";
import {Button} from "@vezham/react-v3";
import type {ButtonProps} from "@vezham/react-v3";

export function WithIcons(props: ButtonProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <Button {...props}>
        <Globe />
        Search
      </Button>
      <Button variant="secondary" {...props}>
        <Plus />
        Add Member
      </Button>
      <Button variant="tertiary" {...props}>
        <Envelope />
        Email
      </Button>
      <Button variant="danger" {...props}>
        <TrashBin />
        Delete
      </Button>
    </div>
  );
}

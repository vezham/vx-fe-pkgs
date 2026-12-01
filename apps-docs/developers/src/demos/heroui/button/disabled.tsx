// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Button} from "@vezham/react-v3";
import type {ButtonProps} from "@vezham/react-v3";

export function Disabled(props: ButtonProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <Button isDisabled {...props}>Primary</Button>
      <Button isDisabled variant="secondary" {...props}>
        Secondary
      </Button>
      <Button isDisabled variant="tertiary" {...props}>
        Tertiary
      </Button>
      <Button isDisabled variant="outline" {...props}>
        Outline
      </Button>
      <Button isDisabled variant="ghost" {...props}>
        Ghost
      </Button>
      <Button isDisabled variant="danger" {...props}>
        Danger
      </Button>
    </div>
  );
}

// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Plus} from "@gravity-ui/icons";
import {Button} from "@vezham/react-v3";
import type {ButtonProps} from "@vezham/react-v3";

export function FullWidth(props: ButtonProps) {
  return (
    <div className="w-[400px] space-y-3">
      <Button fullWidth {...props}>Primary Button</Button>
      <Button fullWidth {...props}>
        <Plus />
        With Icon
      </Button>
    </div>
  );
}

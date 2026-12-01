// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Button, ButtonGroup} from "@vezham/react-v3";
import type {ButtonProps} from "@vezham/react-v3";

export function OutlineVariant(props: Partial<Pick<ButtonProps, "isDisabled" | "isPending" | "fullWidth">>) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <p className="text-sm text-muted">Button</p>
        <div className="flex flex-wrap gap-3">
          <Button {...props} variant="outline">Outline</Button>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-sm text-muted">ButtonGroup</p>
        <ButtonGroup variant="outline">
          <Button {...props}>First</Button>
          <Button {...props}>Second</Button>
          <Button {...props}>Third</Button>
        </ButtonGroup>
      </div>
    </div>
  );
}

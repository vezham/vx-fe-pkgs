// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Button, ButtonGroup} from "@vezham/react-v3";
import type {ButtonGroupProps} from "@vezham/react-v3";

export function WithoutSeparator(props: ButtonGroupProps) {
  return (
    <ButtonGroup {...props}>
      <Button>First</Button>
      <Button>Second</Button>
      <Button>Third</Button>
    </ButtonGroup>
  );
}

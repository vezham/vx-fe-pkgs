// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Switch} from "@vezham/react-v3";
import type {SwitchProps} from "@vezham/react-v3";

export function DefaultSelected(props: Partial<Pick<SwitchProps, "size" | "isDisabled" | "isReadOnly">>) {
  return (
    <Switch {...props} defaultSelected>
      <Switch.Content>
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        Enable notifications
      </Switch.Content>
    </Switch>
  );
}

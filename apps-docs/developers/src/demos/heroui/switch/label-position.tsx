// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Switch} from "@vezham/react-v3";
import type {SwitchProps} from "@vezham/react-v3";

export function LabelPosition(props: Partial<Pick<SwitchProps, "size" | "isDisabled" | "isReadOnly">>) {
  return (
    <div className="flex flex-col gap-4">
      <Switch {...props}>
        <Switch.Content>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          Label after
        </Switch.Content>
      </Switch>
      <Switch {...props}>
        <Switch.Content>
          Label before
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
        </Switch.Content>
      </Switch>
    </div>
  );
}

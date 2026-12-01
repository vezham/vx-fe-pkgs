// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Switch, SwitchGroup} from "@vezham/react-v3";
import type {SwitchProps} from "@vezham/react-v3";

export function GroupHorizontal(props: Partial<Pick<SwitchProps, "size" | "isDisabled" | "isReadOnly">>) {
  return (
    <SwitchGroup className="overflow-x-auto" orientation="horizontal">
      <Switch {...props} name="notifications">
        <Switch.Content>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          Notifications
        </Switch.Content>
      </Switch>
      <Switch {...props} name="marketing">
        <Switch.Content>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          Marketing
        </Switch.Content>
      </Switch>
      <Switch {...props} name="social">
        <Switch.Content>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          Social
        </Switch.Content>
      </Switch>
    </SwitchGroup>
  );
}

// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Switch} from "@vezham/react-v3";
import type {SwitchProps} from "@vezham/react-v3";

export function Sizes(props: Partial<Pick<SwitchProps, "isDisabled" | "isReadOnly">>) {
  return (
    <div className="flex gap-6">
      <Switch {...props} size="sm">
        <Switch.Content>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          Small
        </Switch.Content>
      </Switch>
      <Switch {...props} size="md">
        <Switch.Content>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          Medium
        </Switch.Content>
      </Switch>
      <Switch {...props} size="lg">
        <Switch.Content>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          Large
        </Switch.Content>
      </Switch>
    </div>
  );
}

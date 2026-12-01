// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import {Switch} from "@vezham/react-v3";
import type {SwitchProps} from "@vezham/react-v3";

export function RenderProps(props: Partial<Pick<SwitchProps, "size" | "isDisabled" | "isReadOnly">>) {
  return (
    <Switch {...props}>
      {({isSelected}) => (
        <Switch.Content>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          {isSelected ? "Enabled" : "Disabled"}
        </Switch.Content>
      )}
    </Switch>
  );
}

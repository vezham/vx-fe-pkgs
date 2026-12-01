// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import {Button} from "@vezham/react-v3";
import type {ButtonProps} from "@vezham/react-v3";

export function RenderFunction(props: ButtonProps) {
  return (
    <Button
      render={(renderProps, {isPressed}) => (
        <button {...renderProps} data-custom={isPressed ? "pressed" : "bar"} />
      )}
      {...props}
    >
      Press me
    </Button>
  );
}

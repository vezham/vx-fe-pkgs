// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import type {ButtonProps} from "@vezham/react-v3";

import {Button} from "@vezham/react-v3";

export function Basic(props: ButtonProps) {
  return (
    <Button {...props} onPress={() => console.log("Button pressed")}>
      Click me
    </Button>
  );
}

// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import {Button} from "@vezham/react-v3";
import type {ButtonProps} from "@vezham/react-v3";
import {Ripple} from "m3-ripple";

import "m3-ripple/ripple.css";

export function RippleEffect(props: ButtonProps) {
  return (
    <Button variant="secondary" {...props}>
      <Ripple />
      Click me
    </Button>
  );
}

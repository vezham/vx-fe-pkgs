// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import type {ColorAreaProps} from "@vezham/react-v3";

import {ColorArea} from "@vezham/react-v3";

export function ColorAreaBasic(props: ColorAreaProps) {
  return (
    <ColorArea {...props} defaultValue="rgb(116, 52, 255)">
      <ColorArea.Thumb />
    </ColorArea>
  );
}

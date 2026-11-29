// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import type {ColorSliderProps} from "@vezham/react-v3";

import {ColorSlider, Label} from "@vezham/react-v3";

export function Basic(props: ColorSliderProps) {
  return (
    <ColorSlider {...props} className="w-full max-w-xs" defaultValue="hsl(0, 100%, 50%)">
      <Label />
      <ColorSlider.Output />
      <ColorSlider.Track>
        <ColorSlider.Thumb />
      </ColorSlider.Track>
    </ColorSlider>
  );
}

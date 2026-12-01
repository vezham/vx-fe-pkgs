// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import type {SliderProps} from "@vezham/react-v3";

import {Label, Slider} from "@vezham/react-v3";

export function CustomStyles(props: Partial<SliderProps>) {
  return (
    <Slider {...props} className="w-full max-w-xs" defaultValue={40}>
      <Label className="font-medium text-foreground">Brightness</Label>
      <Slider.Output className="text-xs text-muted tabular-nums" />
      <Slider.Track className="bg-default">
        <Slider.Fill className="bg-accent" />
        <Slider.Thumb className="bg-accent after:bg-accent-foreground" />
      </Slider.Track>
    </Slider>
  );
}

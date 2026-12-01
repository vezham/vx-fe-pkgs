// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {ColorArea} from "@vezham/react-v3";
import type {ColorAreaProps} from "@vezham/react-v3";

export function ColorAreaWithDots(props: Partial<Pick<ColorAreaProps, "colorSpace" | "xChannel" | "yChannel" | "isDisabled">>) {
  return (
    <ColorArea {...props} showDots defaultValue="hsl(200, 100%, 50%)">
      <ColorArea.Thumb />
    </ColorArea>
  );
}

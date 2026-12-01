// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {ColorSwatch} from "@vezham/react-v3";
import type {ColorSwatchProps} from "@vezham/react-v3";

export function ColorSwatchTransparency(props: Partial<Pick<ColorSwatchProps, "size" | "shape">>) {
  return (
    <div className="flex items-center gap-3">
      <ColorSwatch {...props} aria-label="100% opacity" color="rgba(4, 133, 247, 1)" />
      <ColorSwatch {...props} aria-label="75% opacity" color="rgba(4, 133, 247, 0.75)" />
      <ColorSwatch {...props} aria-label="50% opacity" color="rgba(4, 133, 247, 0.5)" />
      <ColorSwatch {...props} aria-label="25% opacity" color="rgba(4, 133, 247, 0.25)" />
      <ColorSwatch {...props} aria-label="0% opacity" color="rgba(4, 133, 247, 0)" />
    </div>
  );
}

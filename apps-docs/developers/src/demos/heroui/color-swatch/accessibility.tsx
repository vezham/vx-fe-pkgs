// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {ColorSwatch} from "@vezham/react-v3";
import type {ColorSwatchProps} from "@vezham/react-v3";

export function ColorSwatchAccessibility(props: Partial<Pick<ColorSwatchProps, "size" | "shape">>) {
  return (
    <div className="flex items-center gap-3">
      <ColorSwatch {...props} aria-label="Primary brand color" color="#0485F7" colorName="Ocean Blue" />
      <ColorSwatch {...props} aria-label="Error state color" color="#EF4444" colorName="Coral Red" />
      <ColorSwatch {...props} aria-label="Warning color" color="#F59E0B" colorName="Sunset Orange" />
    </div>
  );
}

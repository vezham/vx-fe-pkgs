// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {ColorSwatch} from "@vezham/react-v3";
import type {ColorSwatchProps} from "@vezham/react-v3";

export function ColorSwatchSizes(props: Partial<Pick<ColorSwatchProps, "shape">>) {
  return (
    <div className="flex items-center gap-3">
      <ColorSwatch {...props} color="#0485F7" size="xs" />
      <ColorSwatch {...props} color="#EF4444" size="sm" />
      <ColorSwatch {...props} color="#F59E0B" size="md" />
      <ColorSwatch {...props} color="#10B981" size="lg" />
      <ColorSwatch {...props} color="#D946EF" size="xl" />
    </div>
  );
}

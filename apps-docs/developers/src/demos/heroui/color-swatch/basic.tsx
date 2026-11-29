// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import type {ColorSwatchProps} from "@vezham/react-v3";

import {ColorSwatch} from "@vezham/react-v3";

export function ColorSwatchBasic(props: ColorSwatchProps) {
  return (
    <div className="flex items-center gap-3">
      <ColorSwatch {...props} aria-label="Blue" color="#0485F7" />
      <ColorSwatch {...props} aria-label="Red" color="#EF4444" />
      <ColorSwatch {...props} aria-label="Amber" color="#F59E0B" />
      <ColorSwatch {...props} aria-label="Green" color="#10B981" />
      <ColorSwatch {...props} aria-label="Fuchsia" color="#D946EF" />
    </div>
  );
}

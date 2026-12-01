// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {LoaderProps, LoaderVariant} from "@vezham/react-pro-v3";

import {Loader} from "@vezham/react-pro-v3";

const variants: {description: string; variant: LoaderVariant}[] = [
  {description: "Loading", variant: "ring"},
  {description: "Fetching", variant: "classic"},
  {description: "Preparing", variant: "dots"},
  {description: "Connecting", variant: "pulse"},
  {description: "Reading a file", variant: "scan"},
  {description: "Working through steps", variant: "grid"},
  {description: "Organizing", variant: "shuffle"},
  {description: "Listening", variant: "wave"},
  {description: "Thinking", variant: "sparkle"},
  {description: "Reasoning", variant: "atom"},
  {description: "Shaping a plan", variant: "morph"},
  {description: "Planning", variant: "helix"},
  {description: "Solving", variant: "twist"},
  {description: "Open-ended thinking", variant: "infinity"},
];

export function Default(props: LoaderProps) {
  return (
    <div className="grid grid-cols-3 gap-6 sm:grid-cols-7">
      {variants.map(({description, variant}) => (
        <div key={variant} className="flex flex-col items-center gap-2">
          <Loader aria-label={description} size="lg" variant={variant} {...props} />
          <code className="text-muted text-xs">{variant}</code>
        </div>
      ))}
    </div>
  );
}

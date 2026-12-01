// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {LoaderProps} from "@vezham/react-pro-v3";

import type {LoaderVariant} from "@vezham/react-pro-v3";

import {Loader} from "@vezham/react-pro-v3";

const rows: {label: string; variant: LoaderVariant}[] = [
  {label: "Fetching results", variant: "classic"},
  {label: "Reading report.pdf", variant: "scan"},
  {label: "Running 3 of 5 steps", variant: "grid"},
  {label: "Organizing your notes", variant: "shuffle"},
  {label: "Listening", variant: "wave"},
  {label: "Brainstorming ideas", variant: "sparkle"},
  {label: "Reasoning through options", variant: "atom"},
  {label: "Drafting a plan", variant: "morph"},
  {label: "Planning next steps", variant: "helix"},
  {label: "Solving the equation", variant: "twist"},
];

export function WithLabel(props: LoaderProps) {
  return (
    <div className="flex flex-col gap-3">
      {rows.map(({label, variant}) => (
        <Loader key={variant} label={label} variant={variant} {...props} />
      ))}
    </div>
  );
}

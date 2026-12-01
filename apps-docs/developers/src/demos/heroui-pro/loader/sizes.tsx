// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {LoaderProps} from "@vezham/react-pro-v3";

import {Loader} from "@vezham/react-pro-v3";

const sizes = ["sm", "md", "lg"] as const;

export function Sizes(props: LoaderProps) {
  return (
    <div className="flex items-end gap-8">
      {sizes.map((size) => (
        <div key={size} className="flex flex-col items-center gap-2">
          <Loader size={size} {...props} />
          <code className="text-muted text-xs">{size}</code>
        </div>
      ))}
    </div>
  );
}

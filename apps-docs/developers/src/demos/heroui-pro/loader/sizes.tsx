// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {Loader} from "@vezham/react-pro-v3";

const sizes = ["sm", "md", "lg"] as const;

export function Sizes() {
  return (
    <div className="flex items-end gap-8">
      {sizes.map((size) => (
        <div key={size} className="flex flex-col items-center gap-2">
          <Loader size={size} variant="grid" />
          <code className="text-muted text-xs">{size}</code>
        </div>
      ))}
    </div>
  );
}

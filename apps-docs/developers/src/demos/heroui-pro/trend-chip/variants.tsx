// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {TrendChipProps} from "@vezham/react-pro-v3";

import {TrendChip} from "@vezham/react-pro-v3";

export function Variants(props: Partial<TrendChipProps>) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl p-6">
      {(["primary", "secondary", "tertiary", "soft"] as const).map((v) => (
        <div key={v} className="flex items-center gap-3">
          <span className="text-muted w-20 text-xs">{v}</span>
          <TrendChip trend="up" variant={v} {...props}>
            +3.3%
          </TrendChip>
          <TrendChip trend="down" variant={v} {...props}>
            -2.1%
          </TrendChip>
          <TrendChip trend="neutral" variant={v} {...props}>
            0.0%
          </TrendChip>
        </div>
      ))}
    </div>
  );
}

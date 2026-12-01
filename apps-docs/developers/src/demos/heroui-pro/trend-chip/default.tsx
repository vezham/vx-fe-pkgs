// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {TrendChip} from "@vezham/react-pro-v3";
import type {TrendChipProps} from "@vezham/react-pro-v3";

export function Default(props: Partial<TrendChipProps>) {
  return (
    <div className="flex items-center gap-3 rounded-2xl p-6">
      <TrendChip {...props} trend="up">+3.3%</TrendChip>
      <TrendChip {...props} trend="down">-2.1%</TrendChip>
      <TrendChip {...props} trend="neutral">0.0%</TrendChip>
    </div>
  );
}

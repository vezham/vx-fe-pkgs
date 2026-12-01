// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {TrendChipProps} from "@vezham/react-pro-v3";

import {TrendChip} from "@vezham/react-pro-v3";

export function TabularNums(props: Partial<TrendChipProps>) {
  return (
    <div className="flex flex-col items-start gap-2 rounded-2xl p-6">
      <TrendChip {...props} trend="up">+1.1%</TrendChip>
      <TrendChip {...props} trend="up">+22.2%</TrendChip>
      <TrendChip {...props} trend="down">-333.3%</TrendChip>
      <TrendChip {...props} trend="neutral">0.0%</TrendChip>
    </div>
  );
}

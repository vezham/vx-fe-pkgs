// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {CellSwitchProps} from "@vezham/react-pro-v3/cell-switch";

import {useState} from "react";

import {CellSwitch} from "@vezham/react-pro-v3";

export function Controlled(props: Partial<Pick<CellSwitchProps, "variant">>) {
  const [enabled, setEnabled] = useState(true);

  return (
    <div className="flex w-[252px] flex-col gap-2">
      <CellSwitch {...props} aria-label="Animations" isSelected={enabled} onChange={setEnabled}>
        <CellSwitch.Trigger>
          <CellSwitch.Label>Animations</CellSwitch.Label>
          <CellSwitch.Control />
        </CellSwitch.Trigger>
      </CellSwitch>
      <p className="text-muted px-1 text-sm">Animations: {enabled ? "On" : "Off"}</p>
    </div>
  );
}

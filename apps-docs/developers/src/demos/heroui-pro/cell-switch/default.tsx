// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {CellSwitch} from "@vezham/react-pro-v3";
import type {CellSwitchProps} from "@vezham/react-pro-v3/cell-switch";

export function Default(props: Partial<CellSwitchProps>) {
  return (
    <div className="w-[252px]">
      <CellSwitch defaultSelected aria-label="Animations" {...props}>
        <CellSwitch.Trigger>
          <CellSwitch.Label>Animations</CellSwitch.Label>
          <CellSwitch.Control />
        </CellSwitch.Trigger>
      </CellSwitch>
    </div>
  );
}

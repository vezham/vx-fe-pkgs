// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {CellSwitchProps} from "@vezham/react-pro-v3/cell-switch";

import {useState} from "react";

import {CellSwitch} from "@vezham/react-pro-v3";

export function SecondaryGroup(props: Partial<Pick<CellSwitchProps, "variant">>) {
  const [notifications, setNotifications] = useState(true);
  const [marketing, setMarketing] = useState(false);

  return (
    <div className="flex w-[252px] flex-col gap-2">
      <CellSwitch {...props}
        aria-label="Notifications"
        isSelected={notifications}
        onChange={setNotifications}
      >
        <CellSwitch.Trigger>
          <CellSwitch.Label>Notifications</CellSwitch.Label>
          <CellSwitch.Control />
        </CellSwitch.Trigger>
      </CellSwitch>

      <CellSwitch {...props}
        aria-label="Marketing emails"
        isSelected={marketing}
        onChange={setMarketing}
      >
        <CellSwitch.Trigger>
          <CellSwitch.Label>Marketing emails</CellSwitch.Label>
          <CellSwitch.Control />
        </CellSwitch.Trigger>
      </CellSwitch>
    </div>
  );
}

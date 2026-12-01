// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {SegmentProps} from "@vezham/react-pro-v3/segment";

import type {Key} from "react-aria-components/Breadcrumbs";

import {useState} from "react";

import {Segment} from "@vezham/react-pro-v3";

const tabs = [
  {id: "dashboard", label: "Dashboard"},
  {id: "analytics", label: "Analytics"},
  {id: "reports", label: "Reports"},
  {id: "settings", label: "Settings"},
];

export function Controlled(props: Partial<SegmentProps>) {
  const [selected, setSelected] = useState<Key>("analytics");

  return (
    <div className="flex flex-col items-start gap-4">
      <Segment selectedKey={selected} onSelectionChange={setSelected} {...props}>
        {tabs.map((tab) => (
          <Segment.Item key={tab.id} id={tab.id}>
            {tab.label}
          </Segment.Item>
        ))}
      </Segment>
      <span className="text-muted text-sm">
        Selected: <strong className="text-foreground">{String(selected)}</strong>
      </span>
    </div>
  );
}

// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {SegmentProps} from "@vezham/react-pro-v3/segment";

import {Segment} from "@vezham/react-pro-v3";

const tabs = [
  {id: "dashboard", label: "Dashboard"},
  {id: "analytics", label: "Analytics"},
  {id: "reports", label: "Reports"},
  {id: "settings", label: "Settings"},
];

export function WithSeparators(props: Partial<SegmentProps>) {
  return (
    <Segment defaultSelectedKey="dashboard" {...props}>
      {tabs.map((tab) => (
        <Segment.Item key={tab.id} id={tab.id}>
          <Segment.Separator />
          {tab.label}
        </Segment.Item>
      ))}
    </Segment>
  );
}

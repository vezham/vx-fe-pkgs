// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {Segment} from "@vezham/react-pro-v3";
import type {SegmentProps} from "@vezham/react-pro-v3/segment";

const tabs = [
  {id: "dashboard", label: "Dashboard"},
  {id: "analytics", label: "Analytics"},
  {id: "reports", label: "Reports"},
  {id: "settings", label: "Settings"},
];

export function Default(props: Partial<SegmentProps>) {
  return (
    <Segment defaultSelectedKey="dashboard" {...props}>
      {tabs.map((tab) => (
        <Segment.Item key={tab.id} id={tab.id}>
          {tab.label}
        </Segment.Item>
      ))}
    </Segment>
  );
}

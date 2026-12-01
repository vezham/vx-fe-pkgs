// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {SegmentProps} from "@vezham/react-pro-v3/segment";

import {Segment} from "@vezham/react-pro-v3";

export function DisabledItem(props: Partial<SegmentProps>) {
  return (
    <Segment defaultSelectedKey="dashboard" {...props}>
      <Segment.Item id="dashboard">Dashboard</Segment.Item>
      <Segment.Item isDisabled id="analytics">
        Analytics
      </Segment.Item>
      <Segment.Item id="reports">Reports</Segment.Item>
    </Segment>
  );
}

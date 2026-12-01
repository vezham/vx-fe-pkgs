// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {SegmentProps} from "@vezham/react-pro-v3/segment";

import {Segment} from "@vezham/react-pro-v3";

export function TwoItems(props: Partial<SegmentProps>) {
  return (
    <Segment defaultSelectedKey="monthly" size="sm" {...props}>
      <Segment.Item id="monthly">Monthly</Segment.Item>
      <Segment.Item id="yearly">Yearly</Segment.Item>
    </Segment>
  );
}

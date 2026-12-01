// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {Reasoning} from "@vezham/react-pro-v3";
import type {ComponentProps} from "react";

import {useMockStream} from "./mock-stream";

const THINKING =
  "The user wants the headline changes in Tailwind CSS v4.0. I will read the release post, then the upgrade guide, and summarize both.";

export function Default(props: Partial<ComponentProps<typeof Reasoning>>) {
  const {ref, status, text} = useMockStream(THINKING);

  return (
    <Reasoning ref={ref} duration="3s" status={status} {...props}>
      <Reasoning.Trigger />
      <Reasoning.Content>
        <Reasoning.Text>{text}</Reasoning.Text>
      </Reasoning.Content>
    </Reasoning>
  );
}

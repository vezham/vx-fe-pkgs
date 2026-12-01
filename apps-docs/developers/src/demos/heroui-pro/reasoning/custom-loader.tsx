// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {ComponentProps} from "react";

import {Spinner} from "@vezham/react-v3";

import {Reasoning} from "@vezham/react-pro-v3";

import {useMockStream} from "./mock-stream";

const THINKING =
  "The user wants the headline changes in Tailwind CSS v4.0. I will read the release post, then the upgrade guide, and summarize both.";

export function CustomLoader(props: Partial<ComponentProps<typeof Reasoning>>) {
  const {ref, status, text} = useMockStream(THINKING);

  return (
    <div ref={ref} className="flex w-full flex-col gap-6">
      <Reasoning duration="3s" status={status} {...props}>
        <Reasoning.Trigger>
          <Reasoning.Loader variant="sparkle" />
          <Reasoning.Label />
          <Reasoning.Indicator />
        </Reasoning.Trigger>
        <Reasoning.Content>
          <Reasoning.Text>{text}</Reasoning.Text>
        </Reasoning.Content>
      </Reasoning>
      <Reasoning duration="3s" status={status} {...props}>
        <Reasoning.Trigger>
          <Reasoning.Loader>
            <Spinner color="current" size="sm" />
          </Reasoning.Loader>
          <Reasoning.Label />
          <Reasoning.Indicator />
        </Reasoning.Trigger>
        <Reasoning.Content>
          <Reasoning.Text>{text}</Reasoning.Text>
        </Reasoning.Content>
      </Reasoning>
    </div>
  );
}

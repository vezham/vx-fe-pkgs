// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {ComponentProps} from "react";

import {Reasoning} from "@vezham/react-pro-v3";

export function Status(props: Partial<ComponentProps<typeof Reasoning>>) {
  return (
    <div className="flex w-full flex-col gap-6">
      <Reasoning duration="5s" status="stopped" {...props}>
        <Reasoning.Trigger />
        <Reasoning.Content>
          <Reasoning.Text>
            The user wants the headline changes in Tailwind CSS v4.0. The release post covers the
            new engine and
          </Reasoning.Text>
        </Reasoning.Content>
      </Reasoning>
      <Reasoning defaultExpanded status="error" {...props}>
        <Reasoning.Trigger />
        <Reasoning.Content>
          <Reasoning.Text>
            The user wants the headline changes in Tailwind CSS v4.0. I will read the release post
            first, then
          </Reasoning.Text>
        </Reasoning.Content>
      </Reasoning>
    </div>
  );
}

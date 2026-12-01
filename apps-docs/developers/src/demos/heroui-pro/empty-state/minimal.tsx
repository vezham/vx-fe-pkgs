// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {EmptyStateProps} from "@vezham/react-pro-v3";

import {EmptyState} from "@vezham/react-pro-v3";

export function Minimal(props: Partial<EmptyStateProps>) {
  return (
    <div className="w-[420px]">
      <EmptyState {...props}>
        <EmptyState.Header>
          <EmptyState.Title>Nothing here yet</EmptyState.Title>
          <EmptyState.Description>
            Content will appear here once it becomes available.
          </EmptyState.Description>
        </EmptyState.Header>
      </EmptyState>
    </div>
  );
}

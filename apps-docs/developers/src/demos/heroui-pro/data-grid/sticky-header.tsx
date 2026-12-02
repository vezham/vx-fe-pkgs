// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {Default} from "./default";

export function StickyHeader(props: {
  allowsColumnResize?: boolean;
  showSelectionCheckboxes?: boolean;
  stickyHeader?: boolean;
  variant?: "primary" | "secondary";
}) {
  return (
    <Default
      allowsColumnResize
      scrollContainerClassName="max-h-[320px]"
      stickyHeader
      variant="primary"
      {...props}
    />
  );
}

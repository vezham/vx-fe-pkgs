// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {Loader, TextShimmer} from "@vezham/react-pro-v3";

export function Composition() {
  return (
    <Loader size="sm" variant="infinity">
      <Loader.Indicator />
      <Loader.Label>
        <TextShimmer>Thinking</TextShimmer>
      </Loader.Label>
    </Loader>
  );
}

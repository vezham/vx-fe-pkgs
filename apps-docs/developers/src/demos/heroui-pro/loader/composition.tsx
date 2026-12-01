// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {LoaderProps} from "@vezham/react-pro-v3";

import {Loader, TextShimmer} from "@vezham/react-pro-v3";

export function Composition(props: LoaderProps) {
  return (
    <Loader {...props}>
      <Loader.Indicator />
      <Loader.Label>
        <TextShimmer>Thinking</TextShimmer>
      </Loader.Label>
    </Loader>
  );
}

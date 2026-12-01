// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import {Button, Spinner} from "@vezham/react-v3";
import type {ButtonProps} from "@vezham/react-v3";

export function Loading(props: ButtonProps) {
  return (
    <Button isPending {...props}>
      {({isPending}) => (
        <>
          {isPending ? <Spinner color="current" size="sm" /> : null}
          Uploading...
        </>
      )}
    </Button>
  );
}

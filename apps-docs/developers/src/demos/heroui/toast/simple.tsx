// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import {Button, toast} from "@vezham/react-v3";
import type {HeroUIToastOptions} from "@vezham/react-v3";

export function Simple(props: Pick<HeroUIToastOptions, "timeout">) {
  return (
    <div className="flex h-full max-w-xl flex-col items-center justify-center">
      <div className="flex w-full flex-wrap items-center justify-center gap-4">
        <Button size="sm" variant="secondary" onPress={() => toast("Simple message", {
          ...props,
        })}>
          Default
        </Button>
        <Button size="sm" variant="secondary" onPress={() => toast.success("Operation completed", {
          ...props,
        })}>
          Success
        </Button>
        <Button size="sm" variant="secondary" onPress={() => toast.info("New update available", {
          ...props,
        })}>
          Info
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onPress={() => toast.warning("Please check your settings", {
            ...props,
          })}
        >
          Warning
        </Button>
        <Button size="sm" variant="secondary" onPress={() => toast.danger("Something went wrong", {
          ...props,
        })}>
          Error
        </Button>
      </div>
    </div>
  );
}

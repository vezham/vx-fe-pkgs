// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import type {ToastProviderProps} from "@vezham/react-v3";

import {Button, Toast, ToastQueue} from "@vezham/react-v3";

const queue = new ToastQueue();

export function Expanded(props: Partial<Pick<ToastProviderProps, "gap" | "scaleFactor">>) {
  return (
    <div className="flex h-full max-w-xl flex-col items-center justify-center">
      <Toast.Provider {...props}
        isExpanded
        aria-label="Expanded notifications"
        placement="bottom"
        queue={queue}
      />
      <Button
        size="sm"
        variant="secondary"
        onPress={() => {
          queue.add({
            title: "Simple message",
            variant: "default",
          });
          setTimeout(() => {
            queue.add({
              title: "Operation completed",
              variant: "success",
            });
          }, 400);
          setTimeout(() => {
            queue.add({
              title: "New update available",
              variant: "accent",
            });
          }, 800);
        }}
      >
        Show 3 toasts
      </Button>
    </div>
  );
}

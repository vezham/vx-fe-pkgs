// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {CloseButton} from "@vezham/react-v3";
import type {CloseButtonProps} from "@vezham/react-v3";

export function CustomStyles(props: CloseButtonProps) {
  return (
    <CloseButton
      aria-label="Close"
      className="size-8 rounded-full bg-default text-muted hover:bg-default-hover hover:text-foreground active:scale-95"
      {...props}
    />
  );
}

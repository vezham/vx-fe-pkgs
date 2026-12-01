// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Input, Surface} from "@vezham/react-v3";
import type {InputProps} from "@vezham/react-v3";

export function OnSurface(props: Partial<Pick<InputProps, "disabled">>) {
  return (
    <Surface className="flex h-[180px] w-[280px] items-center justify-center rounded-3xl bg-surface p-4">
      <Input {...props} className="w-full" placeholder="Your name" variant="secondary" />
    </Surface>
  );
}

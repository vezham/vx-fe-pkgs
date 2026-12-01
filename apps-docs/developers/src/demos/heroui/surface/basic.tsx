// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Surface} from "@vezham/react-v3";
import type {SurfaceProps} from "@vezham/react-v3";

export function Basic(props: Partial<SurfaceProps>) {
  return (
    <Surface {...props} className="flex min-w-[320px] flex-col gap-3 rounded-3xl p-6">
      <h3 className="text-base font-semibold text-foreground">Surface Content</h3>
      <p className="text-sm text-muted">
        This is a default surface variant. It uses bg-surface styling.
      </p>
    </Surface>
  );
}

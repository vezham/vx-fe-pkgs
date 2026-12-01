// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Spinner} from "@vezham/react-v3";
import type {SpinnerProps} from "@vezham/react-v3";

export function CustomStyles(props: Partial<Pick<SpinnerProps, "color">>) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-surface px-5 py-4">
      <Spinner {...props} className="text-accent" size="sm" />
      <Spinner {...props} className="text-muted" size="md" />
      <Spinner {...props} className="text-success" size="lg" />
    </div>
  );
}

// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Separator} from "@vezham/react-v3";
import type {SeparatorProps} from "@vezham/react-v3";

export function CustomStyles(props: SeparatorProps) {
  return (
    <div className="max-w-xs space-y-4">
      <p className="text-sm font-medium text-foreground">Account settings</p>
      <Separator className="bg-separator-secondary" {...props} />
      <div className="flex items-center gap-3 text-sm text-muted">
        <span>Profile</span>
        <Separator className="h-4 bg-separator" orientation="vertical" {...props} />
        <span>Billing</span>
        <Separator className="h-4 bg-separator" orientation="vertical" {...props} />
        <span>Security</span>
      </div>
    </div>
  );
}

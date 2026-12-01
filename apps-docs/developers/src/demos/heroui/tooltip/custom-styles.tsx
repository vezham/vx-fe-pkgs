// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import type {TooltipProps} from "@vezham/react-v3";

import {Button, Tooltip} from "@vezham/react-v3";

export function CustomStyles(props: TooltipProps) {
  return (
    <Tooltip {...props} delay={0}>
      <Button variant="secondary">Share link</Button>
      <Tooltip.Content className="rounded-lg border border-border/80 bg-surface px-2.5 py-1 text-xs text-foreground shadow-sm">
        <p>Copied to clipboard</p>
      </Tooltip.Content>
    </Tooltip>
  );
}

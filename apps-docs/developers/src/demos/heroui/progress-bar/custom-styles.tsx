// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Label, ProgressBar} from "@vezham/react-v3";
import type {ProgressBarProps} from "@vezham/react-v3";

export function CustomStyles(props: Partial<Pick<ProgressBarProps, "value" | "color" | "size" | "isIndeterminate">>) {
  return (
    <ProgressBar {...props} aria-label="Upload progress" className="w-64" value={props.value ?? 45}>
      <Label className="font-medium text-foreground">Uploading resume.pdf</Label>
      <ProgressBar.Output className="text-xs text-muted tabular-nums" />
      <ProgressBar.Track className="rounded-full bg-default">
        <ProgressBar.Fill className="rounded-full bg-accent" />
      </ProgressBar.Track>
    </ProgressBar>
  );
}

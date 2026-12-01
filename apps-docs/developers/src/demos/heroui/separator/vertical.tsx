// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Separator} from "@vezham/react-v3";
import type {SeparatorProps} from "@vezham/react-v3";

export function Vertical(props: SeparatorProps) {
  return (
    <div className="text-small flex h-5 items-center space-x-4">
      <div>Blog</div>
      <Separator orientation="vertical" {...props} />
      <div>Docs</div>
      <Separator orientation="vertical" {...props} />
      <div>Source</div>
    </div>
  );
}

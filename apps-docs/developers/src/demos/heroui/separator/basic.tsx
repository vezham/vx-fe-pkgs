// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Separator} from "@vezham/react-v3";
import type {SeparatorProps} from "@vezham/react-v3";

export function Basic(props: Partial<SeparatorProps>) {
  return (
    <div className="max-w-md">
      <div className="space-y-1">
        <h4 className="text-medium font-medium">HeroUI v3 Components</h4>
        <p className="text-small text-default-400">Beautiful, fast and modern React UI library.</p>
      </div>
      <Separator {...props} className="my-4" />
      <div className="text-small flex h-5 items-center space-x-4">
        <div>Blog</div>
        <Separator orientation="vertical" {...props} />
        <div>Docs</div>
        <Separator orientation="vertical" {...props} />
        <div>Source</div>
      </div>
    </div>
  );
}

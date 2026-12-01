// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Skeleton} from "@vezham/react-v3";
import type {SkeletonProps} from "@vezham/react-v3";

export function TextContent(props: SkeletonProps) {
  return (
    <div className="w-full max-w-md space-y-3">
      <Skeleton {...props} className="h-4 w-full rounded" />
      <Skeleton {...props} className="h-4 w-5/6 rounded" />
      <Skeleton {...props} className="h-4 w-4/6 rounded" />
      <Skeleton {...props} className="h-4 w-full rounded" />
      <Skeleton {...props} className="h-4 w-3/6 rounded" />
    </div>
  );
}

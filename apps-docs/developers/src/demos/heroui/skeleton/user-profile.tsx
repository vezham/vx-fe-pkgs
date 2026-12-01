// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Skeleton} from "@vezham/react-v3";
import type {SkeletonProps} from "@vezham/react-v3";

export function UserProfile(props: SkeletonProps) {
  return (
    <div className="flex items-center gap-3">
      <Skeleton {...props} className="h-10 w-10 shrink-0 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton {...props} className="h-3 w-36 rounded-lg" />
        <Skeleton {...props} className="h-3 w-24 rounded-lg" />
      </div>
    </div>
  );
}

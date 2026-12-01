// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Skeleton} from "@vezham/react-v3";
import type {SkeletonProps} from "@vezham/react-v3";

export function SingleShimmer(props: SkeletonProps) {
  return (
    <div className="skeleton--shimmer relative grid w-full max-w-xl grid-cols-3 gap-4 overflow-hidden rounded-xl">
      <Skeleton animationType="none" {...props} className="h-24 rounded-xl" />
      <Skeleton animationType="none" {...props} className="h-24 rounded-xl" />
      <Skeleton animationType="none" {...props} className="h-24 rounded-xl" />
    </div>
  );
}

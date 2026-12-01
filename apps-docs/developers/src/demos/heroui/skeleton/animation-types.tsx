// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Skeleton} from "@vezham/react-v3";
import type {SkeletonProps} from "@vezham/react-v3";

export function AnimationTypes(props: SkeletonProps) {
  return (
    <div className="grid w-full max-w-xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <div className="space-y-2">
        <p className="truncate text-xs text-muted">Shimmer</p>
        <div className="shadow-panel space-y-3 rounded-lg bg-transparent p-4">
          <Skeleton animationType="shimmer" {...props} className="h-20 rounded-lg" />
          <Skeleton animationType="shimmer" {...props} className="h-3 w-3/5 rounded-lg" />
          <Skeleton animationType="shimmer" {...props} className="h-3 w-4/5 rounded-lg" />
        </div>
      </div>

      <div className="space-y-2">
        <p className="truncate text-xs text-muted">Pulse</p>
        <div className="shadow-panel space-y-3 rounded-lg bg-transparent p-4">
          <Skeleton animationType="pulse" {...props} className="h-20 rounded-lg" />
          <Skeleton animationType="pulse" {...props} className="h-3 w-3/5 rounded-lg" />
          <Skeleton animationType="pulse" {...props} className="h-3 w-4/5 rounded-lg" />
        </div>
      </div>

      <div className="space-y-2">
        <p className="truncate text-xs text-muted">None</p>
        <div className="shadow-panel space-y-3 rounded-lg bg-transparent p-4">
          <Skeleton animationType="none" {...props} className="h-20 rounded-lg" />
          <Skeleton animationType="none" {...props} className="h-3 w-3/5 rounded-lg" />
          <Skeleton animationType="none" {...props} className="h-3 w-4/5 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Link} from "@vezham/react-v3";
import type {LinkProps} from "@vezham/react-v3";

export function LinkUnderlineAndOffset(props: LinkProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-muted">Default hover underline</p>
        <Link href="#" {...props}>
          Hover to see the underline
          <Link.Icon />
        </Link>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-muted">Always visible underline</p>
        <Link className="underline" href="#" {...props}>
          Underline always visible
          <Link.Icon />
        </Link>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-muted">No underline</p>
        <Link className="no-underline" href="#" {...props}>
          Link without any underline
          <Link.Icon />
        </Link>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-muted">Changing the underline offset</p>
        <div className="flex flex-col gap-3">
          <Link className="underline-offset-1" href="#" {...props}>
            Offset 1 (1px space)
            <Link.Icon />
          </Link>
          <Link className="underline-offset-2" href="#" {...props}>
            Offset 2 (2px space)
            <Link.Icon />
          </Link>
          <Link className="underline-offset-3" href="#" {...props}>
            Offset 3 (3px space)
            <Link.Icon />
          </Link>
          <Link className="underline-offset-4" href="#" {...props}>
            Offset 4 (4px space)
            <Link.Icon />
          </Link>
        </div>
      </div>
    </div>
  );
}

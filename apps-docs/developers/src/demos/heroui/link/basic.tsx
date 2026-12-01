// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Link} from "@vezham/react-v3";
import type {LinkProps} from "@vezham/react-v3";

export function LinkBasic(props: LinkProps) {
  return (
    <Link {...props} href="#">
      Call to action
      <Link.Icon />
    </Link>
  );
}

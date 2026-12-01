// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import {Link} from "@vezham/react-v3";
import type {LinkProps} from "@vezham/react-v3";

export function RenderFunction(props: LinkProps) {
  return (
    <Link href="#" {...props} render={(renderProps) => <span {...renderProps} data-custom="foo" />}>
      Call to action
      <Link.Icon />
    </Link>
  );
}

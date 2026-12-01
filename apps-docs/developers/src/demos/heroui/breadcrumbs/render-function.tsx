// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import {Breadcrumbs} from "@vezham/react-v3";
import type {BreadcrumbsProps} from "@vezham/react-v3";

export function RenderFunction(props: BreadcrumbsProps) {
  return (
    <Breadcrumbs {...props} render={(renderProps) => <ol {...renderProps} data-custom="foo" />}>
      <Breadcrumbs.Item render={(renderProps) => <li {...(renderProps as any)} data-custom="bar" />}>
        Home
      </Breadcrumbs.Item>
      <Breadcrumbs.Item render={(renderProps) => <li {...(renderProps as any)} data-custom="bar" />}>
        Products
      </Breadcrumbs.Item>
      <Breadcrumbs.Item render={(renderProps) => <li {...(renderProps as any)} data-custom="bar" />}>
        Electronics
      </Breadcrumbs.Item>
      <Breadcrumbs.Item render={(renderProps) => <li {...(renderProps as any)} data-custom="bar" />}>
        Laptop
      </Breadcrumbs.Item>
    </Breadcrumbs>
  );
}

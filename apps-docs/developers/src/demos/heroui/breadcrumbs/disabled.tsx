// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import {Breadcrumbs} from "@vezham/react-v3";
import type {BreadcrumbsProps} from "@vezham/react-v3";

export default function BreadcrumbsDisabled(props: BreadcrumbsProps) {
  return (
    <Breadcrumbs isDisabled {...props}>
      <Breadcrumbs.Item href="#">Home</Breadcrumbs.Item>
      <Breadcrumbs.Item href="#">Products</Breadcrumbs.Item>
      <Breadcrumbs.Item href="#">Electronics</Breadcrumbs.Item>
      <Breadcrumbs.Item>Laptop</Breadcrumbs.Item>
    </Breadcrumbs>
  );
}

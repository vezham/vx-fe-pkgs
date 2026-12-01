// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import type {TagGroupProps} from "@vezham/react-v3";

import {Label, Tag, TagGroup} from "@vezham/react-v3";

export function TagGroupVariants(props: Partial<Pick<TagGroupProps, "size" | "variant">>) {
  return (
    <div className="flex flex-col gap-8">
      <TagGroup selectionMode="single" variant="default" {...props}>
        <Label>Default</Label>
        <TagGroup.List>
          <Tag>News</Tag>
          <Tag>Travel</Tag>
          <Tag>Gaming</Tag>
        </TagGroup.List>
      </TagGroup>

      <TagGroup selectionMode="single" variant="surface" {...props}>
        <Label>Surface</Label>
        <TagGroup.List>
          <Tag>News</Tag>
          <Tag>Travel</Tag>
          <Tag>Gaming</Tag>
        </TagGroup.List>
      </TagGroup>
    </div>
  );
}

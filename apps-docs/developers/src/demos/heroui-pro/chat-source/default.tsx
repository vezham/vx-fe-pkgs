// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {ChatSource} from "@vezham/react-pro-v3";
import type {ChatSourceProps} from "@vezham/react-pro-v3";

export function Default(props: Partial<ChatSourceProps>) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <ChatSource
        {...props}
        description="Beautiful, fast, and modern React UI components."
        faviconUrl="https://www.google.com/s2/favicons?domain_url=https://heroui.com&sz=64"
        href="https://heroui.com"
        title="HeroUI"
      />
      <ChatSource title="Q3-launch-brief.pdf" />
    </div>
  );
}

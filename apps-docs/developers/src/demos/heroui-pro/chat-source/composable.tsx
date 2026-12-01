// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {ChatSourceProps} from "@vezham/react-pro-v3/chat-source";

import {ChatSource} from "@vezham/react-pro-v3";

const FAVICON_URL = "https://www.google.com/s2/favicons?domain_url=https://react.dev&sz=64";

export function Composable(props: Partial<ChatSourceProps>) {
  return (
    <ChatSource {...props} href="https://react.dev">
      <ChatSource.Trigger>
        <ChatSource.Icon faviconUrl={FAVICON_URL} />
        <ChatSource.Title>React docs</ChatSource.Title>
      </ChatSource.Trigger>
      <ChatSource.Preview>
        <div className="flex max-w-72 flex-col gap-2">
          <div className="flex items-center gap-2">
            <ChatSource.Icon faviconUrl={FAVICON_URL} />
            <span className="text-foreground text-sm font-medium">react.dev</span>
          </div>
          <p className="text-muted text-sm">
            Official React documentation for learning modern React patterns.
          </p>
        </div>
      </ChatSource.Preview>
    </ChatSource>
  );
}

// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {ChatSourcesListProps} from "@vezham/react-pro-v3/chat-source";

import {ChatSource, ChatSources} from "@vezham/react-pro-v3";

const SOURCES = [
  {href: "https://heroui.com", title: "HeroUI"},
  {href: "https://react.dev", title: "React"},
  {href: "https://tailwindcss.com", title: "Tailwind CSS"},
  {href: "https://developer.mozilla.org", title: "MDN"},
  {href: "https://web.dev", title: "web.dev"},
];

const getFaviconUrl = (href: string) =>
  `https://www.google.com/s2/favicons?domain_url=${encodeURIComponent(href)}&sz=64`;

export function MaxVisible(props: Partial<ChatSourcesListProps>) {
  return (
    <ChatSources.List {...props}>
      {SOURCES.map((source) => (
        <ChatSource
          key={source.href}
          faviconUrl={getFaviconUrl(source.href)}
          href={source.href}
          title={source.title}
        />
      ))}
    </ChatSources.List>
  );
}

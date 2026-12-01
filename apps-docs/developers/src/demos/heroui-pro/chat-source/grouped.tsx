// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {ChatSourceProps} from "@vezham/react-pro-v3/chat-source";

import {ChatSource, ChatSources} from "@vezham/react-pro-v3";

const SOURCES = [
  {href: "https://heroui.com", title: "HeroUI"},
  {href: "https://react.dev", title: "React"},
  {href: "https://tailwindcss.com", title: "Tailwind CSS"},
];

const getFaviconUrl = (href: string) =>
  `https://www.google.com/s2/favicons?domain_url=${encodeURIComponent(href)}&sz=64`;

export function Grouped(props: Partial<ChatSourceProps>) {
  return (
    <ChatSources>
      <ChatSources.Trigger>
        <span className="inline-flex -space-x-1.5">
          {SOURCES.map((source) => (
            <img
              key={source.href}
              alt=""
              className="border-background size-5 rounded-full border object-cover"
              src={getFaviconUrl(source.href)}
            />
          ))}
        </span>
        {SOURCES.length} sources
      </ChatSources.Trigger>
      <ChatSources.Content>
        <ChatSources.List>
          {SOURCES.map((source) => (
            <ChatSource {...props}
              key={source.href}
              faviconUrl={getFaviconUrl(source.href)}
              href={source.href}
              title={source.title}
            />
          ))}
        </ChatSources.List>
      </ChatSources.Content>
    </ChatSources>
  );
}

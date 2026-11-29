// Adapted documented HeroUI Pro example; see ../README.md.
export type Message = {
  id: string;
  role: "assistant" | "user";
  text: string;
};

export const MESSAGES: Message[] = [
  {
    id: "1",
    role: "user",
    text: "How does auto-scroll work in chat UIs?",
  },
  {
    id: "2",
    role: "assistant",
    text: `Stick-to-bottom keeps the view on the latest message while a reply streams in.

Once you scroll up, new content arrives without pulling the view away from what you are reading.`,
  },
  {
    id: "3",
    role: "user",
    text: "What brings me back to the latest message?",
  },
  {
    id: "4",
    role: "assistant",
    text: "Scroll back to the bottom and the view follows new content again. A jump button can do the same in one press.",
  },
  {
    id: "5",
    role: "user",
    text: "Does it work with markdown replies?",
  },
  {
    id: "6",
    role: "assistant",
    text: `Yes. Any content can grow inside the conversation:

- Markdown and code blocks
- Reasoning traces and tool calls
- Images and attachments`,
  },
];

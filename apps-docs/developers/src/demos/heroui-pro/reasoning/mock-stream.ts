// Adapted documented HeroUI Pro example; see ../README.md.
import {useEffect, useRef, useState} from "react";

// Streams `fullText` word by word once it is on screen, pausing while off screen.

const FIRST_WORD_MS = 1200;
const WORD_MS = 80;

export function useMockStream(fullText: string) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [received, setReceived] = useState(0);
  const words = fullText.split(/(?<= )/);
  const isDone = received === words.length;
  const status = isDone ? "complete" : "streaming";

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => setIsVisible(!!entry?.isIntersecting));

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || isDone) return;

    const timer = setTimeout(
      () => setReceived(received + 1),
      received === 0 ? FIRST_WORD_MS : WORD_MS,
    );

    return () => clearTimeout(timer);
  }, [isDone, isVisible, received]);

  return {ref, status, text: words.slice(0, received).join("")} as const;
}

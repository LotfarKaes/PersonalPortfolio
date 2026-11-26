import { useEffect, useState } from "react";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Typewriter line in the hero — ported from the original inline script.
 */
export function useTypingEffect(
  phrases: readonly string[],
  resetKey?: string,
) {
  const [text, setText] = useState(phrases[0] ?? "");

  useEffect(() => {
    if (phrases.length === 0) return;

    if (prefersReducedMotion()) {
      setText(phrases[0]);
      return;
    }

    let roleIndex = 0;
    let charCount = phrases[0]?.length ?? 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = phrases[roleIndex] ?? "";
      setText(word.slice(0, charCount));

      let delay = deleting ? 26 : 52;
      if (!deleting && charCount === word.length) {
        delay = 2200;
        deleting = true;
      } else if (deleting && charCount === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % phrases.length;
        delay = 400;
      }
      charCount += deleting ? -1 : 1;
      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [phrases, resetKey]);

  return text;
}
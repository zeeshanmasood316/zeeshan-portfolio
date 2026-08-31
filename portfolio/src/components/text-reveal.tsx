"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { DURATION, EASE_PREMIUM, STAGGER } from "@/lib/motion";

const line: Variants = {
  hidden: { opacity: 0, y: "100%" },
  visible: { opacity: 1, y: "0%" },
};

type Tag = "h1" | "h2" | "h3" | "p" | "span";

/**
 * Editorial line/word-mask reveal — each word is clipped inside its own
 * overflow-hidden box and slides up into place. Extracted from Hero's
 * original per-word headline animation so the same effect can drive both
 * the hero name and project titles without duplicating the logic.
 */
export function TextReveal({
  text,
  as = "span",
  className,
  wordClassName,
  trigger = "inView",
  baseDelay = 0,
  stagger = STAGGER.loose,
  duration = DURATION.hero,
}: {
  text: string;
  as?: Tag;
  className?: string;
  wordClassName?: string;
  trigger?: "mount" | "inView";
  baseDelay?: number;
  stagger?: number;
  duration?: number;
}) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  const Wrapper = as;

  // initial/animate/whileInView are always the same two variant names,
  // never conditionally undefined — see the long comment in Reveal.tsx for
  // why: an `undefined` target under reduced motion tells framer-motion to
  // leave the element's style alone, which leaves it stuck at the *server's*
  // hidden-pose style forever (React's hydration doesn't patch mismatched
  // style attributes). Only the transition duration/delay collapse to 0.
  const trackingProps =
    trigger === "mount"
      ? { initial: "hidden" as const, animate: "visible" as const }
      : {
          initial: "hidden" as const,
          whileInView: "visible" as const,
          viewport: { once: true, margin: "-80px" },
        };

  return (
    <Wrapper className={`overflow-hidden ${className ?? ""}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="block overflow-hidden">
            <motion.span
              className={`block ${wordClassName ?? ""}`}
              variants={line}
              transition={{
                duration: reduced ? 0 : duration,
                delay: reduced ? 0 : baseDelay + i * stagger,
                ease: EASE_PREMIUM,
              }}
              {...trackingProps}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    </Wrapper>
  );
}

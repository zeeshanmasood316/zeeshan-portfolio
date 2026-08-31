"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { DURATION, EASE_PREMIUM } from "@/lib/motion";

const variants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export function Reveal({
  children,
  delay = 0,
  as = "div",
  className,
}: {
  children: ReactNode;
  delay?: number;
  as?: "div" | "span" | "li";
  className?: string;
}) {
  const reduced = useReducedMotion();
  const Component = motion[as];

  // `initial`/`whileInView` are always the same two variant names — never
  // conditionally undefined — for two reasons: (1) branching to a plain
  // static element (the very first approach here) renders a different
  // subtree than what SSR produced for any client with reduced-motion
  // enabled, which is a hard hydration mismatch; (2) setting initial/animate
  // to `undefined` when reduced (the next approach tried) tells framer-motion
  // "leave this element's style alone," which sounds right but actually
  // leaves it stuck at the *server's* hidden-pose inline style forever,
  // since React's hydration explicitly does not patch mismatched style
  // attributes and framer-motion never applies a target if none is given.
  // Only the transition duration/delay collapse to 0 under reduced motion —
  // the pose is still always driven to "visible", just instantly.
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={variants}
      transition={{
        duration: reduced ? 0 : DURATION.reveal,
        delay: reduced ? 0 : delay,
        ease: EASE_PREMIUM,
      }}
    >
      {children}
    </Component>
  );
}

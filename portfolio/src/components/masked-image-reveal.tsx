"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { DURATION, EASE_PREMIUM } from "@/lib/motion";

/**
 * Cinematic image entrance: a soft clip-path inset combined with a subtle
 * scale-down and fade, settling into its final frame. Used for the hero
 * portrait (`trigger="mount"`) and every project visual (`trigger="inView"`).
 */
export function MaskedImageReveal({
  children,
  className,
  delay = 0,
  trigger = "inView",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  trigger?: "mount" | "inView";
}) {
  const reduced = useReducedMotion();

  const pose = {
    hidden: { clipPath: "inset(8%)", scale: 1.04, opacity: 0 },
    visible: { clipPath: "inset(0% 0% 0% 0%)", scale: 1, opacity: 1 },
  };

  // initial/animate/whileInView always target the same real poses — never
  // conditionally undefined. See Reveal.tsx for why: an undefined target
  // under reduced motion leaves the element stuck at the server's hidden
  // pose forever, since React's hydration doesn't patch mismatched style
  // attributes and framer-motion never drives toward a target that isn't
  // given. Only the transition duration/delay collapse to 0.
  const trackingProps =
    trigger === "mount"
      ? { initial: pose.hidden, animate: pose.visible }
      : {
          initial: pose.hidden,
          whileInView: pose.visible,
          viewport: { once: true, margin: "-80px" },
        };

  return (
    <motion.div
      className={className}
      {...trackingProps}
      transition={{ duration: reduced ? 0 : DURATION.reveal, delay: reduced ? 0 : delay, ease: EASE_PREMIUM }}
    >
      {children}
    </motion.div>
  );
}

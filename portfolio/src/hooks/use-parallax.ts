"use client";

import { useRef } from "react";
import { useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useMediaQuery } from "@/hooks/use-media-query";
import { PARALLAX } from "@/lib/motion";

/**
 * Subtle scroll-tied vertical translation for a target element — attach
 * `ref` to the element whose scroll passage should drive the effect, and
 * `style={{ y }}` to the (usually inner) element that should actually move.
 * Distance collapses to 0 under reduced motion and is scaled down on mobile.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(distance: number) {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 767px)", false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const effectiveDistance = reduced ? 0 : isMobile ? distance * PARALLAX.mobileScale : distance;
  const y = useTransform(scrollYProgress, [0, 1], [0, effectiveDistance]);

  return { ref, y };
}

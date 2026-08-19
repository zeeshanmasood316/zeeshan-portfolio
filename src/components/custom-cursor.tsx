"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useMediaQuery } from "@/hooks/use-media-query";

type CursorState = "default" | "interactive" | "text";

const SPRING = { type: "spring", damping: 30, stiffness: 350, mass: 0.5 } as const;
// Reduced motion: keep the cursor's colors/states/label, just drop the
// spring "lag" so it snaps directly to the pointer instead of trailing it.
const INSTANT = { type: "tween", duration: 0 } as const;

// Nearest ancestor-or-self wins, so a plain <a>/<button> nested inside a
// data-cursor-text card (e.g. the "Source" link inside a project card
// labeled VIEW) correctly gets its own ring instead of inheriting the label.
const TARGET_SELECTOR = "a, button, input, select, [role='button'], [data-cursor-text]";

const SIZE: Record<CursorState, number> = {
  default: 16,
  interactive: 48,
  text: 96,
};

export function CustomCursor() {
  const isTouch = useMediaQuery("(pointer: coarse)", false);
  const reducedMotion = useReducedMotion();
  const followTransition = reducedMotion ? INSTANT : SPRING;
  const [state, setState] = useState<CursorState>("default");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, followTransition);
  const springY = useSpring(y, followTransition);

  useEffect(() => {
    if (isTouch) return;

    document.body.classList.add("custom-cursor-active");

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);

      const match = (e.target as HTMLElement | null)?.closest<HTMLElement>(TARGET_SELECTOR);
      if (match?.dataset.cursorText) {
        setState("text");
        setLabel(match.dataset.cursorText);
      } else if (match) {
        setState("interactive");
        setLabel("");
      } else {
        setState("default");
        setLabel("");
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, [isTouch, x, y]);

  if (isTouch) return null;

  const size = SIZE[state];

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[9999]"
      style={{ x: springX, y: springY }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.15 }}
    >
      <motion.div
        className={
          state === "text"
            ? "absolute left-0 top-0 flex items-center justify-center rounded-full bg-accent shadow-lg shadow-accent/30"
            : state === "interactive"
              ? "absolute left-0 top-0 rounded-full border border-accent bg-accent/10 backdrop-blur-sm"
              : "absolute left-0 top-0 rounded-full bg-paper mix-blend-difference"
        }
        style={{ x: "-50%", y: "-50%" }}
        animate={{ width: size, height: size }}
        transition={followTransition}
      >
        <AnimatePresence>
          {state === "text" && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: reducedMotion ? 0 : 0.18, ease: "easeOut" }}
              className="whitespace-nowrap px-2 font-mono text-[11px] font-bold uppercase tracking-wide text-black"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {state === "default" && (
        <div className="absolute left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
      )}
    </motion.div>
  );
}

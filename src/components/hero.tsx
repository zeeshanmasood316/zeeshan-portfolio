"use client";

import { motion, useReducedMotion } from "framer-motion";
import { identity } from "@/lib/content";

const line = {
  hidden: { opacity: 0, y: "100%" },
  visible: { opacity: 1, y: "0%" },
};

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex min-h-svh flex-col justify-end px-(--container-edge) pb-16 pt-32 sm:pb-20"
    >
      <div className="mx-auto w-full max-w-360">
        <p className="text-eyebrow mb-6 text-accent">Software Engineer — Full-Stack &amp; UI/UX</p>

        <h1 className="overflow-hidden">
          <span className="sr-only">{identity.name}</span>
          <span aria-hidden="true">
            {identity.name.split(" ").map((word, i) => (
              <span key={word} className="block overflow-hidden">
                <motion.span
                  className="text-display-1 block text-paper"
                  initial={reduced ? undefined : "hidden"}
                  animate={reduced ? undefined : "visible"}
                  variants={line}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 16 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col gap-8 border-t border-line pt-8 sm:flex-row sm:items-end sm:justify-between"
        >
          <p className="max-w-xl text-lg leading-relaxed text-paper-soft sm:text-xl">
            I build full-stack products end to end — typed React frontends, hand-rolled Node
            servers, and the UI/UX decisions that sit between them.
          </p>

          <div className="flex shrink-0 gap-3 text-eyebrow">
            <a
              href="#work"
              className="rounded-sm bg-accent px-5 py-3 text-ink transition-colors hover:bg-accent-2"
            >
              View work
            </a>
            <a
              href="#contact"
              className="rounded-sm border border-line px-5 py-3 text-paper transition-colors hover:border-accent hover:text-accent"
            >
              Contact
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

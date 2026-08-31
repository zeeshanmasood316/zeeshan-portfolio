"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { identity } from "@/lib/content";
import heroPortrait from "@/assets/hero-portrait.jpg";
import { TextReveal } from "@/components/text-reveal";
import { MaskedImageReveal } from "@/components/masked-image-reveal";
import { useParallax } from "@/hooks/use-parallax";
import { DURATION, EASE_PREMIUM, PARALLAX } from "@/lib/motion";

export function Hero() {
  const reduced = useReducedMotion();
  const { ref: parallaxRef, y: parallaxY } = useParallax<HTMLElement>(PARALLAX.hero);

  return (
    <section
      id="hero"
      ref={parallaxRef}
      className="relative flex min-h-svh flex-col justify-end overflow-hidden pb-16 pt-32 sm:pb-20"
    >
      {/* Layer 1 — portrait. Mobile: in-flow banner above the copy, face kept
          in frame. Desktop: absolute on the right, using the photo's own
          negative space so the wireframe/grid background still reads on the
          left where the copy sits. The left edge is alpha-masked (not
          color-painted) so the fixed SpatialBackground grid/glow behind it
          shows through continuously instead of stopping dead at a hard
          rectangle — a painted gradient can match the flat ink color but not
          the grid texture, so it still reads as a seam. The clip-path/scale
          entrance (MaskedImageReveal) and this CSS mask-image are separate
          effects that compose cleanly on the same element. */}
      <MaskedImageReveal
        trigger="mount"
        delay={0.25}
        className="relative mx-(--container-edge) mb-10 aspect-4/3 overflow-hidden rounded-2xl border border-line lg:absolute lg:inset-y-0 lg:right-0 lg:z-0 lg:mx-0 lg:mb-0 lg:aspect-auto lg:w-[58%] lg:rounded-none lg:border-0 xl:w-[62%] lg:[mask-image:linear-gradient(to_right,transparent_0%,black_26%)] lg:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_26%)]"
      >
        <motion.div style={{ y: parallaxY }} className="absolute inset-0">
          <Image
            src={heroPortrait}
            alt="Muhammad Zeeshan at his desk in a dark, cinematically lit workspace"
            fill
            preload
            quality={85}
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="object-cover"
            style={{ objectPosition: "62% 28%" }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(30,26,23,0.5) 0%, transparent 30%), linear-gradient(to bottom, rgba(30,26,23,0.35) 0%, transparent 22%)",
            }}
          />

          {/* Layer 4 — a restrained technical detail: real coordinates for
              Lahore (city-level only — see content.ts note on privacy). */}
          <p className="text-eyebrow absolute bottom-4 right-4 hidden text-accent-light/90 sm:block">
            31.5497° N · 74.3436° E — LAHORE
          </p>
        </motion.div>
      </MaskedImageReveal>

      {/* Layer 3 — editorial typography, constrained to the left column on
          desktop so it reads inside the portrait's own negative space. */}
      <div className="relative z-10 mx-auto w-full max-w-360 px-(--container-edge)">
        <div className="lg:max-w-xl xl:max-w-2xl">
          <p className="text-eyebrow mb-6 text-accent-light">Software Engineer — Full-Stack &amp; UI/UX</p>

          <TextReveal
            as="h1"
            text={identity.name}
            trigger="mount"
            baseDelay={0.1}
            wordClassName="text-display-1 text-paper"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduced ? 0 : DURATION.reveal,
            delay: reduced ? 0 : 0.5,
            ease: EASE_PREMIUM,
          }}
          className="mt-10 flex flex-col gap-8 border-t border-line pt-8 sm:flex-row sm:items-end sm:justify-between lg:max-w-xl xl:max-w-2xl"
        >
          <p className="max-w-xl text-lg leading-relaxed text-paper-soft sm:text-xl">
            I build full-stack products end to end — typed React frontends, hand-rolled Node
            servers, and the UI/UX decisions that sit between them.
          </p>

          <div className="flex shrink-0 gap-3 text-eyebrow">
            <a
              href="#work"
              className="rounded-sm bg-accent-deep px-5 py-3 text-paper transition-colors hover:bg-accent"
            >
              View work
            </a>
            <a
              href="#contact"
              className="rounded-sm border border-line px-5 py-3 text-paper transition-colors hover:border-accent hover:text-accent-light"
            >
              Contact
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

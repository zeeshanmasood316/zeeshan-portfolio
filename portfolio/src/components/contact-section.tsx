import { Reveal } from "@/components/reveal";
import { MagneticLink } from "@/components/magnetic-link";
import { identity } from "@/lib/content";

export function ContactSection() {
  return (
    <section id="contact" className="relative z-10 px-(--container-edge) py-32 sm:py-40">
      <div className="mx-auto max-w-360 text-center">
        <Reveal>
          <p className="text-eyebrow text-accent-light">07 — Contact</p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-display-1 mt-8 text-balance text-paper">Let&apos;s build something.</h2>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex justify-center">
            <MagneticLink
              href={`mailto:${identity.email}`}
              className="inline-block rounded-full border border-line px-6 py-4 font-mono text-base text-paper transition-colors hover:border-accent hover:text-accent-light sm:px-10 sm:py-6 sm:text-2xl"
            >
              {identity.email}
            </MagneticLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

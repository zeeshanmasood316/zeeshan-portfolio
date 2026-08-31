import { Reveal } from "@/components/reveal";
import { journey } from "@/lib/content";

export function Journey() {
  return (
    <section className="relative z-10 px-(--container-edge) py-24 sm:py-32">
      <div className="mx-auto max-w-360">
        <Reveal>
          <p className="text-eyebrow text-accent-light">03 — Journey</p>
          <h2 className="text-display-2 mt-4 max-w-2xl">From fundamentals to shipped products.</h2>
        </Reveal>

        <ol className="mt-16 divide-y divide-line border-t border-line">
          {journey.map((entry, i) => (
            <Reveal key={entry.title} as="li" delay={i * 0.05}>
              <div className="grid gap-2 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-8">
                <p className="text-eyebrow text-mute sm:col-span-3">{entry.period}</p>
                <h3 className="text-display-3 sm:col-span-3">{entry.title}</h3>
                <p className="text-paper-soft sm:col-span-6">{entry.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

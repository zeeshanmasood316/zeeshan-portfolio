import { Reveal } from "@/components/reveal";

const principles = [
  {
    title: "Hierarchy",
    description: "Size, weight, and space do the work before color ever has to.",
  },
  {
    title: "Systems",
    description: "A small set of tokens, reused everywhere, instead of one-off decisions.",
  },
  {
    title: "Motion",
    description: "Every transition earns its place — none are decoration.",
  },
  {
    title: "Restraint",
    description: "One accent color. It means something because it's rare.",
  },
];

function HierarchyDemo() {
  return (
    <div className="flex flex-col gap-2">
      <span className="h-3 w-full rounded-sm bg-paper" />
      <span className="h-2.5 w-3/4 rounded-sm bg-paper-soft/70" />
      <span className="h-2 w-1/2 rounded-sm bg-mute/50" />
    </div>
  );
}

function SystemsDemo() {
  const swatches = ["bg-accent", "bg-paper", "bg-mute", "bg-ink-2"];
  return (
    <div className="flex gap-2">
      {swatches.map((c) => (
        <span key={c} className={`h-8 w-8 rounded-full border border-line ${c}`} />
      ))}
    </div>
  );
}

function MotionDemo() {
  return (
    <div className="flex h-8 w-full items-center">
      <span className="h-2 w-2 rounded-full bg-accent transition-transform duration-500 ease-out group-hover:translate-x-[calc(100%-0.5rem)]" />
      <span className="ml-2 h-px flex-1 bg-line" />
    </div>
  );
}

function RestraintDemo() {
  return (
    <div className="flex h-8 items-center gap-1.5">
      {Array.from({ length: 8 }).map((_, i) => (
        <span
          key={i}
          className={`h-8 w-2 rounded-sm ${i === 3 ? "bg-accent" : "bg-line"}`}
        />
      ))}
    </div>
  );
}

const demos = [HierarchyDemo, SystemsDemo, MotionDemo, RestraintDemo];

export function UiUxSection() {
  return (
    <section className="relative z-10 px-(--container-edge) py-24 sm:py-32">
      <div className="mx-auto max-w-360">
        <Reveal>
          <p className="text-eyebrow text-accent">05 — UI/UX</p>
          <h2 className="text-display-2 mt-4 max-w-2xl">
            The design system, showing its own work.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((principle, i) => {
            const Demo = demos[i];
            return (
              <Reveal key={principle.title} delay={i * 0.05} className="group bg-ink p-8">
                <div className="mb-10">
                  <Demo />
                </div>
                <h3 className="text-display-3 text-paper">{principle.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper-soft">
                  {principle.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { Reveal } from "@/components/reveal";
import { ToolIcon } from "@/components/tool-icon";
import { stack } from "@/lib/content";

export function StackSection() {
  return (
    <section id="stack" className="relative z-10 px-(--container-edge) py-24 sm:py-32">
      <div className="mx-auto max-w-360">
        <Reveal>
          <p className="text-eyebrow text-accent-light">05 — Stack</p>
          <h2 className="text-display-2 mt-4 max-w-2xl">Tools with evidence behind them.</h2>
          <p className="mt-4 max-w-xl text-paper-soft">
            Everything here has shipped in at least one of the projects above — nothing listed
            just because it&apos;s popular.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-x-8 gap-y-12 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((category, ci) => (
            <Reveal key={category.label} delay={ci * 0.05}>
              <h3 className="text-eyebrow text-mute">{category.label}</h3>
              <ul className="mt-6 flex flex-col gap-3">
                {category.items.map((item) => (
                  <li key={item} className="group flex items-center gap-3">
                    <span className="h-px w-4 bg-line transition-all duration-300 group-hover:w-8 group-hover:bg-accent" />
                    <ToolIcon
                      label={item}
                      className="h-4 w-4 text-mute transition-colors group-hover:text-accent-light"
                    />
                    <span className="text-lg text-paper transition-colors group-hover:text-accent-light">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

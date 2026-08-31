import { Reveal } from "@/components/reveal";
import { identity } from "@/lib/content";

// The three shipped projects (Cinefest / Vibe-Management / Website Excorcism)
// already have their own repos linked from the Work section above — this
// list only shows what isn't already shown there, so Work stays the single
// place those three links live.
const repos = [
  {
    name: "python-lecture / dialer",
    description: "Early Python fundamentals — data structures and control flow.",
    language: "Python",
    href: "https://github.com/zeeshanmasood316/dialer",
  },
];

export function GitHubSection() {
  return (
    <section className="relative z-10 px-(--container-edge) py-24 sm:py-32">
      <div className="mx-auto max-w-360">
        <Reveal>
          <p className="text-eyebrow text-accent-light">06 — Build in public</p>
          <h2 className="text-display-2 mt-4 max-w-2xl">What&apos;s actually on GitHub.</h2>
        </Reveal>

        <ul className="mt-16 divide-y divide-line border-t border-line">
          {repos.map((repo, i) => (
            <Reveal key={repo.name} as="li" delay={i * 0.04}>
              <a
                href={repo.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-text="EXPLORE"
                className="group grid gap-2 py-6 transition-colors sm:grid-cols-12 sm:items-center sm:gap-8"
              >
                <span className="text-lg text-paper transition-colors group-hover:text-accent-light sm:col-span-4">
                  {repo.name}
                </span>
                <span className="text-paper-soft sm:col-span-6">{repo.description}</span>
                <span className="text-eyebrow text-mute sm:col-span-2 sm:text-right">
                  {repo.language}
                </span>
              </a>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.1} className="mt-10">
          <a
            href={identity.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-eyebrow inline-block rounded-sm border border-line px-5 py-3 text-paper transition-colors hover:border-accent hover:text-accent-light"
          >
            View more on GitHub ↗
          </a>
        </Reveal>
      </div>
    </section>
  );
}

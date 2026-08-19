import { Reveal } from "@/components/reveal";
import { identity } from "@/lib/content";

const repos = [
  {
    name: "ProjectManagement",
    description: "Vibe-Management — the workspace platform, live on Render.",
    language: "JavaScript",
    href: "https://github.com/zeeshanmasood316/ProjectManagement",
  },
  {
    name: "Website-Excorcism",
    description: "AI-based website audit tool, live on Railway.",
    language: "JavaScript",
    href: "https://github.com/zeeshanmasood316/Website-Excorcism",
  },
  {
    name: "final_website",
    description: "Cinefest — the ticket-booking app, live on Vercel.",
    language: "TypeScript",
    href: "https://github.com/zeeshanmasood316/final_website",
  },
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
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-eyebrow text-accent">06 — Build in public</p>
              <h2 className="text-display-2 mt-4 max-w-2xl">What&apos;s actually on GitHub.</h2>
            </div>
            <a
              href={identity.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-eyebrow border-b border-line pb-1 text-paper transition-colors hover:border-accent hover:text-accent"
            >
              @zeeshanmasood316 ↗
            </a>
          </div>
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
                <span className="text-lg text-paper transition-colors group-hover:text-accent sm:col-span-4">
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
      </div>
    </section>
  );
}

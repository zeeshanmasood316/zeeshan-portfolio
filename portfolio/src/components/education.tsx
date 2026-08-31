import { Reveal } from "@/components/reveal";
import { ToolIcon } from "@/components/tool-icon";
import { education, certifications, academicProjects } from "@/lib/content";

export function Education() {
  return (
    <section id="education" className="relative z-10 px-(--container-edge) py-24 sm:py-32">
      <div className="mx-auto max-w-360">
        <Reveal>
          <p className="text-eyebrow text-accent-light">04 — Education</p>
          <h2 className="text-display-2 mt-4 max-w-2xl">
            Electrical engineering underneath, self-taught software on top.
          </h2>
        </Reveal>

        <ol className="mt-16 divide-y divide-line border-t border-line">
          {education.map((entry, i) => (
            <Reveal key={entry.degree} as="li" delay={i * 0.05}>
              <div className="grid gap-2 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-8">
                <p className="text-eyebrow text-mute sm:col-span-3">{entry.period}</p>
                <h3 className="text-display-3 sm:col-span-4">{entry.degree}</h3>
                <div className="text-paper-soft sm:col-span-5">
                  <p>
                    {entry.institution} — {entry.location}
                  </p>
                  {entry.note && <p className="mt-1 text-eyebrow text-accent-light">{entry.note}</p>}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="mt-16 grid gap-x-8 gap-y-12 border-t border-line pt-12 sm:grid-cols-2">
          <Reveal>
            <h3 className="text-eyebrow text-mute">Certifications</h3>
            <ul className="mt-6 flex flex-col gap-5">
              {certifications.map((cert) => (
                <li key={cert.name} className="flex gap-3">
                  <span className="mt-1.5 h-px w-4 shrink-0 bg-line" />
                  <div>
                    <p className="text-display-3 text-paper">{cert.name}</p>
                    <p className="text-eyebrow mt-1 flex items-center gap-2 text-mute">
                      <ToolIcon label={cert.provider} className="h-3.5 w-3.5" />
                      {cert.provider}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.05}>
            <h3 className="text-eyebrow text-mute">Academic projects</h3>
            <ul className="mt-6 flex flex-col gap-6">
              {academicProjects.map((project) => (
                <li key={project.name}>
                  <p className="text-paper">{project.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-paper-soft">
                    {project.description}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

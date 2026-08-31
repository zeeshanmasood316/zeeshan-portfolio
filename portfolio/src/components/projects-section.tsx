import { Reveal } from "@/components/reveal";
import { ProjectCase } from "@/components/project-case";
import { projects } from "@/lib/content";

export function ProjectsSection() {
  return (
    <div id="work">
      <div className="relative z-10 px-(--container-edge) pt-24 sm:pt-32">
        <div className="mx-auto max-w-360">
          <Reveal>
            <p className="text-eyebrow text-accent-light">02 — Selected work</p>
            <h2 className="text-display-2 mt-4 max-w-2xl">
              Three products, built end to end.
            </h2>
          </Reveal>
        </div>
      </div>

      {projects.map((project, i) => {
        // The sections immediately above/below this list (About, Journey)
        // are always dark, so a light card at either end of the list still
        // needs its blend edge there. Between two adjacent light cards,
        // skip the fade entirely — same color on both sides, nothing to
        // blend, and fading there would carve an unwanted dark stripe
        // between them instead.
        const prevTheme = i === 0 ? "dark" : projects[i - 1].theme;
        const nextTheme = i === projects.length - 1 ? "dark" : projects[i + 1].theme;

        return (
          <ProjectCase
            key={project.id}
            project={project}
            fadeTop={project.theme !== prevTheme}
            fadeBottom={project.theme !== nextTheme}
          />
        );
      })}
    </div>
  );
}

import type { Project } from "@/lib/content";

export function ProjectVisual({ project }: { project: Project }) {
  const dark = project.theme === "dark";

  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden border ${
        dark ? "border-line bg-ink-2" : "border-cream-line bg-[#eae6db]"
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 39px, ${
            dark ? "rgba(245,245,242,0.06)" : "rgba(17,17,17,0.06)"
          } 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, ${
            dark ? "rgba(245,245,242,0.06)" : "rgba(17,17,17,0.06)"
          } 40px)`,
        }}
      />

      <span
        aria-hidden="true"
        className={`absolute -bottom-6 -right-2 select-none font-display text-[9rem] font-semibold leading-none tracking-tighter sm:text-[13rem] ${
          dark ? "text-paper/10" : "text-cream-ink/10"
        }`}
      >
        {project.number}
      </span>

      <div className="absolute left-5 top-5 flex items-center gap-2">
        <span className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-accent" : "bg-accent-deep"}`} />
        <span className={`text-eyebrow ${dark ? "text-mute" : "text-cream-ink/60"}`}>
          {project.status}
        </span>
      </div>

      <div className="absolute bottom-5 left-5 right-5">
        <p className={`text-display-3 ${dark ? "text-paper" : "text-cream-ink"}`}>{project.name}</p>
      </div>
    </div>
  );
}

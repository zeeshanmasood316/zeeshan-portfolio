"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ProjectCoverArt } from "@/components/project-cover-art";
import { useParallax } from "@/hooks/use-parallax";
import { DURATION, EASE_PREMIUM, PARALLAX } from "@/lib/motion";
import type { Project } from "@/lib/content";

export function ProjectVisual({ project }: { project: Project }) {
  const dark = project.theme === "dark";
  const reduced = useReducedMotion();
  const { ref, y } = useParallax(PARALLAX.project);

  return (
    <div
      ref={ref}
      className={`group relative aspect-4/3 w-full overflow-hidden border ${
        dark ? "border-line bg-ink-2" : "border-cream-line bg-[#e1e5e4]"
      }`}
    >
      <motion.div
        style={{ y }}
        whileHover={reduced ? undefined : { scale: 1.03 }}
        transition={{ duration: DURATION.base, ease: EASE_PREMIUM }}
        className="absolute inset-0"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 39px, ${
              dark ? "rgba(235,239,238,0.06)" : "rgba(74,65,60,0.06)"
            } 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, ${
              dark ? "rgba(235,239,238,0.06)" : "rgba(74,65,60,0.06)"
            } 40px)`,
          }}
        />

        <ProjectCoverArt project={project} />
      </motion.div>

      {/* Restrained hover feedback — communicates interactivity without a
          heavy overlay or the image itself distorting. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${
          dark ? "bg-accent/10" : "bg-accent-deep/10"
        }`}
      />

      <div className="absolute left-5 top-5 flex items-center gap-2">
        <span className={`text-eyebrow ${dark ? "text-mute" : "text-cream-ink/60"}`}>
          {project.number}
        </span>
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

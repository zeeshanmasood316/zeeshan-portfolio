"use client";

import type { MouseEvent } from "react";
import { Reveal } from "@/components/reveal";
import { TextReveal } from "@/components/text-reveal";
import { MaskedImageReveal } from "@/components/masked-image-reveal";
import { ProjectVisual } from "@/components/project-visual";
import { DURATION, STAGGER } from "@/lib/motion";
import type { Project } from "@/lib/content";

function handleCardClick(e: MouseEvent<HTMLElement>, liveUrl: string) {
  // Real <a> elements (Live site / Source) handle their own navigation —
  // let them, and don't double-fire. Also don't hijack a text selection.
  if ((e.target as HTMLElement).closest("a")) return;
  if (window.getSelection()?.toString()) return;
  window.open(liveUrl, "_blank", "noopener,noreferrer");
}

function Links({ project, dark }: { project: Project; dark: boolean }) {
  const linkClass = `text-eyebrow inline-flex items-center gap-2 border-b pb-1 transition-colors ${
    dark
      ? "border-line text-paper hover:border-accent hover:text-accent-light"
      : "border-cream-line text-cream-ink hover:border-accent-deep hover:text-accent-deep"
  }`;

  return (
    <div className="flex flex-wrap gap-6">
      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
        Live site ↗
      </a>
      {project.githubUrl && (
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Source ↗
        </a>
      )}
    </div>
  );
}

// Light ("cream") cards previously sat as a flat, hard-edged block against
// the site's otherwise all-dark palette. This blends whichever edges border
// a dark section back into ink so it reads as part of the same system
// rather than a jarring cutout, while an edge shared with another light
// card stays solid cream straight through (no fade — same color, nothing
// to blend, and fading it would carve an unwanted dark stripe between them).
function lightSectionBackground(fadeTop: boolean, fadeBottom: boolean) {
  const top = fadeTop ? "var(--color-ink) 0%, var(--color-cream) 8%" : "var(--color-cream) 0%";
  const bottom = fadeBottom
    ? "var(--color-cream) 92%, var(--color-ink) 100%"
    : "var(--color-cream) 100%";
  return { background: `linear-gradient(to bottom, ${top}, ${bottom})` };
}

// Frosted glass panel the text sits on, for the light cards only.
const glassPanelClass =
  "rounded-2xl border border-white/60 bg-white/40 p-8 shadow-[0_8px_40px_rgba(74,65,60,0.16)] backdrop-blur-xl sm:p-10";

function TechTags({ project, dark }: { project: Project; dark: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {project.tech.map((t) => (
        <li
          key={t}
          className={`text-eyebrow rounded-full border px-3 py-1 ${
            dark ? "border-line text-paper-soft" : "border-cream-line text-cream-ink"
          }`}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

// Reveal choreography shared by every layout: image settles in first, then
// eyebrow/number, title, description, metadata, and finally the CTA — per
// the "image → number → title → description → metadata → CTA" sequence.
const EYEBROW_DELAY = STAGGER.base * 2;
const TITLE_DELAY = STAGGER.base * 3;
const DESCRIPTION_DELAY = STAGGER.base * 4;
const META_DELAY = STAGGER.base * 5;
const CTA_DELAY = STAGGER.base * 6;

export function ProjectCase({
  project,
  fadeTop = true,
  fadeBottom = true,
}: {
  project: Project;
  fadeTop?: boolean;
  fadeBottom?: boolean;
}) {
  const dark = project.theme === "dark";
  const wrapClass = dark ? "bg-ink text-paper" : "on-light text-cream-ink";

  // Whole card is click-to-navigate (pointer convenience on top of the real
  // "Live site" / "Source" links, which stay independently keyboard/AT
  // accessible). data-cursor-text drives the custom cursor's "VIEW" label.
  const cardProps = {
    onClick: (e: MouseEvent<HTMLElement>) => handleCardClick(e, project.liveUrl),
    "data-cursor-text": "VIEW",
    className: `${wrapClass} relative z-10 cursor-pointer px-(--container-edge) py-24 sm:py-32`,
    style: dark ? undefined : lightSectionBackground(fadeTop, fadeBottom),
  };

  const eyebrow = (
    <Reveal delay={EYEBROW_DELAY}>
      <p className={`text-eyebrow ${dark ? "text-accent-light" : "text-accent-deep"}`}>
        {project.number} — {project.category}
      </p>
    </Reveal>
  );

  const title = (
    <TextReveal
      as="h3"
      text={project.name}
      trigger="inView"
      baseDelay={TITLE_DELAY}
      duration={DURATION.reveal}
      wordClassName="text-display-2"
      className="mt-4"
    />
  );

  const description = (
    <Reveal delay={DESCRIPTION_DELAY}>
      <p
        className={`mt-6 max-w-xl text-base leading-relaxed sm:text-lg ${dark ? "text-paper-soft" : "text-cream-ink/80"}`}
      >
        {project.description}
      </p>
    </Reveal>
  );

  if (project.layout === "split") {
    return (
      <section {...cardProps}>
        <div className="mx-auto grid max-w-360 gap-12 lg:grid-cols-2 lg:items-center">
          <MaskedImageReveal trigger="inView">
            <ProjectVisual project={project} />
          </MaskedImageReveal>
          <div className={dark ? undefined : glassPanelClass}>
            {eyebrow}
            {title}
            {description}
            <Reveal delay={META_DELAY} className="mt-8">
              <TechTags project={project} dark={dark} />
            </Reveal>
            <Reveal delay={CTA_DELAY} className="mt-8">
              <Links project={project} dark={dark} />
            </Reveal>
          </div>
        </div>
      </section>
    );
  }

  if (project.layout === "asymmetric") {
    return (
      <section {...cardProps}>
        <div className="mx-auto grid max-w-360 gap-12 lg:grid-cols-12">
          <div className={`lg:col-span-5 lg:col-start-1 ${dark ? "" : glassPanelClass}`}>
            {eyebrow}
            {title}
            {description}
          </div>
          <div className="lg:col-span-7">
            <MaskedImageReveal trigger="inView">
              <ProjectVisual project={project} />
            </MaskedImageReveal>
            <Reveal delay={META_DELAY} className="mt-8 flex flex-wrap items-center justify-between gap-6">
              <TechTags project={project} dark={dark} />
              <Links project={project} dark={dark} />
            </Reveal>
          </div>
        </div>
      </section>
    );
  }

  // full
  return (
    <section {...cardProps}>
      <div className="mx-auto max-w-360">
        <div
          className={`flex flex-wrap items-end justify-between gap-6 border-b pb-8 ${
            dark ? "border-line" : "border-cream-line"
          }`}
        >
          <div>
            {eyebrow}
            {title}
          </div>
          <Reveal delay={CTA_DELAY}>
            <Links project={project} dark={dark} />
          </Reveal>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <MaskedImageReveal trigger="inView" className="lg:col-span-8">
            <ProjectVisual project={project} />
          </MaskedImageReveal>
          <div className="lg:col-span-4">
            {description}
            <Reveal delay={META_DELAY} className="mt-8">
              <TechTags project={project} dark={dark} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

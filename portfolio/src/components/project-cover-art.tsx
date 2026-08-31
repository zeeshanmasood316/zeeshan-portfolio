import type { ReactNode } from "react";
import type { Project } from "@/lib/content";

// Abstract, code-drawn cover art — one motif per project, keyed off
// `project.id`. No real screenshots exist for any of these three projects
// (none were ever supplied), so this stands in as a premium, editorial visual
// identity per project rather than a fabricated screenshot or a flat
// typographic panel. Colors are drawn from the site's own palette, not each
// project's own brand.

const line = (dark: boolean) => (dark ? "rgba(235,239,238,0.18)" : "rgba(74,65,60,0.18)");
const accent = (dark: boolean) => (dark ? "#bb6c43" : "#9d5b38");
const accent2 = (dark: boolean) => (dark ? "#c8906d" : "#9d5b38");

/** Cinefest — a cinema seat map, with one cluster of seats selected. */
function SeatMapMotif({ dark }: { dark: boolean }) {
  const cols = 9;
  const rows = 5;
  const highlighted = new Set(["3-2", "4-2", "5-2", "4-1"]);

  return (
    <svg
      viewBox="0 0 360 280"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <ellipse cx="180" cy="6" rx="150" ry="16" fill={accent(dark)} opacity="0.14" />
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => {
          const key = `${c}-${r}`;
          const on = highlighted.has(key);
          return (
            <rect
              key={key}
              x={20 + c * 36}
              y={60 + r * 38}
              width="22"
              height="18"
              rx="4"
              fill={on ? accent(dark) : "none"}
              fillOpacity={on ? 0.85 : 1}
              stroke={on ? "none" : line(dark)}
              strokeWidth="1"
            />
          );
        })
      )}
    </svg>
  );
}

/** Vibe-Management — kanban lanes of task cards, one lane mid-progress. */
function WorkspaceMotif({ dark }: { dark: boolean }) {
  const lanes = [
    { h: 130, cards: [0.9, 0.55] },
    { h: 176, cards: [0.7, 0.9, 0.4] },
    { h: 96, cards: [0.5] },
    { h: 154, cards: [0.8, 0.3] },
  ];

  return (
    <svg
      viewBox="0 0 360 280"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {lanes.map((lane, li) => {
        const x = 22 + li * 82;
        return (
          <g key={li}>
            <rect
              x={x}
              y={28}
              width="64"
              height={lane.h}
              rx="6"
              fill="none"
              stroke={line(dark)}
              strokeWidth="1.5"
            />
            {lane.cards.map((w, ci) => {
              const active = li === 1 && ci === 1;
              return (
                <rect
                  key={ci}
                  x={x + 8}
                  y={44 + ci * 34}
                  width={48 * w}
                  height="18"
                  rx="4"
                  fill={active ? accent(dark) : line(dark)}
                  fillOpacity={active ? 0.85 : 1}
                />
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

/** Website Excorcism — a scan sweep over an evidence checklist. */
function AuditMotif({ dark }: { dark: boolean }) {
  const rows = [true, true, false, true, true];

  return (
    <svg
      viewBox="0 0 360 280"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect x="0" y="34" width="360" height="60" fill={accent(dark)} opacity="0.07" />
      <rect x="0" y="34" width="360" height="2.5" fill={accent2(dark)} opacity="0.6" />
      {rows.map((ok, i) => (
        <g key={i} transform={`translate(28, ${118 + i * 30})`}>
          <circle
            cx="6"
            cy="6"
            r="6"
            fill="none"
            stroke={ok ? accent(dark) : line(dark)}
            strokeWidth="1.5"
          />
          {ok && (
            <path
              d="M3 6.2 5.2 8.6 9.6 3.4"
              stroke={accent(dark)}
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          <rect x="20" y="2" width={ok ? 220 : 140} height="8" rx="4" fill={line(dark)} />
        </g>
      ))}
    </svg>
  );
}

const MOTIFS: Record<string, (props: { dark: boolean }) => ReactNode> = {
  cinefest: SeatMapMotif,
  "vibe-management": WorkspaceMotif,
  "website-excorcism": AuditMotif,
};

export function ProjectCoverArt({ project }: { project: Project }) {
  const Motif = MOTIFS[project.id];
  if (!Motif) return null;
  return <Motif dark={project.theme === "dark"} />;
}

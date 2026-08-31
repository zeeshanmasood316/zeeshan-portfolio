import {
  siReact,
  siTypescript,
  siJavascript,
  siTailwindcss,
  siVite,
  siHtml5,
  siNodedotjs,
  siExpress,
  siHono,
  siTrpc,
  siPython,
  siSqlite,
  siVercel,
  siRender,
  siRailway,
  siGit,
  siFigma,
  siCoursera,
  type SimpleIcon,
} from "simple-icons";

// Maps a stack item / certification provider label (verbatim, as it appears
// in content.ts) to its real brand icon. Only labels with a genuine,
// unambiguous simple-icons match are listed here — anything absent (e.g.
// "UI/UX Systems", "Design Tokens", which aren't real brands) simply renders
// with no icon rather than a fabricated or misleading mark.
export const TOOL_ICONS: Record<string, SimpleIcon> = {
  React: siReact,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  "Tailwind CSS": siTailwindcss,
  Vite: siVite,
  "HTML/CSS": siHtml5,
  "Node.js": siNodedotjs,
  Express: siExpress,
  Hono: siHono,
  tRPC: siTrpc,
  Python: siPython,
  "SQLite / libSQL": siSqlite,
  Vercel: siVercel,
  Render: siRender,
  Railway: siRailway,
  Git: siGit,
  Figma: siFigma,
  Coursera: siCoursera,
};

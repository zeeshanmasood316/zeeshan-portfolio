// Every fact in this file is sourced from verified material: the live project
// URLs, the public GitHub repositories at github.com/zeeshanmasood316, their
// READMEs, and Muhammad Zeeshan's own CV. Nothing here is invented — if a
// detail couldn't be verified, it was left out rather than guessed. The CV's
// home address and phone number are deliberately excluded from public content
// — city-level location only.

export const identity = {
  name: "Muhammad Zeeshan",
  focusLine: "Software Engineering · Full-Stack Development · UI/UX",
  email: "m.zeeshan.masood0151@gmail.com",
  github: "https://github.com/zeeshanmasood316",
  linkedin: "https://www.linkedin.com/in/muhammad-zeeshan-5a9303367",
} as const;

export type Project = {
  id: string;
  number: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  tech: string[];
  liveUrl: string;
  githubUrl?: string;
  status?: string;
  layout: "full" | "split" | "asymmetric";
  theme: "dark" | "light";
};

export const projects: Project[] = [
  {
    id: "cinefest",
    number: "01",
    name: "Cinefest",
    category: "Ticket booking platform",
    summary: "A movie ticket booking platform with real seat selection and digital tickets.",
    description:
      "A full-stack ticketing app: browsing showtimes, picking theatres, choosing seats on an interactive map, and getting a QR-coded digital ticket at the end. Built mobile-first, with multi-language support and regional payment methods wired in.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite", "Hono", "tRPC"],
    liveUrl: "https://cinefest-app.vercel.app/",
    githubUrl: "https://github.com/zeeshanmasood316/final_website",
    status: "Live on Vercel",
    layout: "full",
    theme: "dark",
  },
  {
    id: "vibe-management",
    number: "02",
    name: "Vibe-Management",
    category: "Workspace & project management",
    summary: "A Slack-style workspace for running projects, not just chatting about them.",
    description:
      "A collaborative workspace platform: channel-based team messaging, Kanban task boards, meeting notes, and risk/decision tracking, sitting behind role-based access (CEO, Admin, Moderator, Member). Runs on a hand-rolled Node.js server — no framework — with SQLite for persistence, and an optional AI-assisted planning feature.",
    tech: ["Node.js", "SQLite / Turso libSQL", "Vanilla JS (ES Modules)", "HTML/CSS", "Gemini API"],
    liveUrl: "https://projectmanagement-1-6u78.onrender.com/",
    githubUrl: "https://github.com/zeeshanmasood316/ProjectManagement",
    status: "Live on Render",
    layout: "split",
    theme: "light",
  },
  {
    id: "website-excorcism",
    number: "03",
    name: "Website Excorcism",
    category: "AI-based website audit tool",
    summary: "An audit tool that shows its work instead of handing you a black-box score.",
    description:
      "Crawls a real, public website and reports on SEO, accessibility, performance, and mobile usability — with evidence, not guesses. Pages it can't reach are reported as blocked rather than silently skipped or faked. Findings export to JSON or print straight to PDF, with optional AI-generated explanations layered on top of the raw evidence.",
    tech: ["Node.js", "Express", "Playwright", "Chromium", "React", "Vite"],
    liveUrl: "https://abladux-ai-based-audit-production.up.railway.app/",
    githubUrl: "https://github.com/zeeshanmasood316/Website-Excorcism",
    status: "Live on Railway",
    layout: "asymmetric",
    theme: "light",
  },
];

export type StackCategory = {
  label: string;
  items: string[];
};

export const stack: StackCategory[] = [
  {
    label: "Frontend",
    items: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "Vite", "HTML/CSS"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "Hono", "tRPC", "Python"],
  },
  {
    label: "Data & Infra",
    items: ["SQLite / libSQL", "Vercel", "Render", "Railway", "Git"],
  },
  {
    label: "Design",
    items: ["Figma", "UI/UX Systems", "Design Tokens"],
  },
];

export type JourneyEntry = {
  period: string;
  title: string;
  description: string;
};

// Ordered from real repository creation dates (github.com/zeeshanmasood316).
export const journey: JourneyEntry[] = [
  {
    period: "Late 2024",
    title: "Foundations in Python",
    description:
      "Started with core programming concepts — data structures, dictionaries, control flow — building small scripts to make the fundamentals stick.",
  },
  {
    period: "Mid 2026",
    title: "First full-stack builds",
    description:
      "Shipped Cinefest, a ticket-booking platform with real seat selection and payment integration — the first project that combined a typed frontend with an API layer end to end.",
  },
  {
    period: "August 2026",
    title: "Website Excorcism",
    description:
      "Built an AI-assisted website audit tool that crawls real pages with Playwright and reports evidence-backed SEO, accessibility, and performance findings.",
  },
  {
    period: "August 2026 — ongoing",
    title: "Vibe-Management",
    description:
      "Currently building a Slack-style project management workspace from a hand-rolled Node.js server — channels, Kanban boards, and role-based access, with no framework underneath.",
  },
];

export type EducationEntry = {
  period: string;
  degree: string;
  institution: string;
  location: string;
  note?: string;
};

// From Muhammad Zeeshan's CV.
export const education: EducationEntry[] = [
  {
    period: "2024 — 2028",
    degree: "B.Sc. Electrical Engineering",
    institution: "UET Lahore (New Campus)",
    location: "Kala Shah Kaku, Pakistan",
    note: "In progress · CM Laptop Scheme recipient, on merit",
  },
];

export type CertificationEntry = {
  name: string;
  provider: string;
};

// From Muhammad Zeeshan's CV.
export const certifications: CertificationEntry[] = [
  { name: "Introduction to DevOps", provider: "Coursera" },
  { name: "Hands-on Introduction to Linux Commands and Shell Scripting", provider: "Coursera" },
  { name: "Python for Data Science, AI & Development", provider: "Coursera" },
];

export type AcademicProject = {
  period: string;
  name: string;
  description: string;
};

// Coursework projects from Muhammad Zeeshan's CV — distinct from the shipped,
// live products in the Work section above. No live URL or repo exists for
// these, so they're presented as academic record rather than case studies.
export const academicProjects: AcademicProject[] = [
  {
    period: "Jan. 2026",
    name: "Automated Solar-Powered Night Lights",
    description:
      "A solar-based light built with transistors, paired with a battery health analyzer to monitor battery condition.",
  },
  {
    period: "Jan. 2026",
    name: "DC Motor-Based Weight-Lifting System",
    description:
      "Demonstrated the mechanical working of a motor, observing effects like load variation on performance.",
  },
];

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
] as const;

export const socials = [
  { label: "GitHub", href: identity.github },
  { label: "LinkedIn", href: identity.linkedin },
  { label: "Email", href: `mailto:${identity.email}` },
] as const;

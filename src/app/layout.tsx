import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/custom-cursor";
import { identity } from "@/lib/content";
import { siteName, siteTagline, siteUrl } from "@/lib/site";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — Software Engineer, Full-Stack & UI/UX`,
    template: `%s — ${siteName}`,
  },
  description: siteTagline,
  keywords: [
    "Muhammad Zeeshan",
    "software engineer",
    "full-stack developer",
    "UI/UX",
    "React developer",
    "Next.js portfolio",
  ],
  authors: [{ name: identity.name, url: identity.github }],
  creator: identity.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: `${identity.name} — Portfolio`,
    title: `${siteName} — Software Engineer, Full-Stack & UI/UX`,
    description: siteTagline,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} — Software Engineer, Full-Stack & UI/UX`,
    description: siteTagline,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: identity.name,
      email: `mailto:${identity.email}`,
      url: siteUrl,
      sameAs: [identity.github, identity.linkedin],
      jobTitle: "Software Engineer",
      knowsAbout: [
        "Software Engineering",
        "Full-Stack Development",
        "UI/UX Design",
        "React",
        "TypeScript",
        "Node.js",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: `${identity.name} — Portfolio`,
      description: siteTagline,
      publisher: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-svh bg-ink text-paper antialiased">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-sm bg-accent px-4 py-2 text-sm font-medium text-ink transition-transform focus-visible:translate-y-0"
        >
          Skip to content
        </a>
        <div className="grain-overlay" aria-hidden="true" />
        <CustomCursor />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}

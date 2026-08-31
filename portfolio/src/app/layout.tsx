import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/custom-cursor";
import { identity, education, certifications } from "@/lib/content";
import { siteName, siteTagline, siteUrl } from "@/lib/site";

const clashDisplay = localFont({
  variable: "--font-clash-display",
  display: "swap",
  src: [
    { path: "../assets/fonts/clash-display/ClashDisplay-400.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/clash-display/ClashDisplay-500.woff2", weight: "500", style: "normal" },
    { path: "../assets/fonts/clash-display/ClashDisplay-600.woff2", weight: "600", style: "normal" },
    { path: "../assets/fonts/clash-display/ClashDisplay-700.woff2", weight: "700", style: "normal" },
  ],
});

const satoshi = localFont({
  variable: "--font-satoshi",
  display: "swap",
  src: [
    { path: "../assets/fonts/satoshi/Satoshi-400.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/satoshi/Satoshi-500.woff2", weight: "500", style: "normal" },
    { path: "../assets/fonts/satoshi/Satoshi-700.woff2", weight: "700", style: "normal" },
    { path: "../assets/fonts/satoshi/Satoshi-900.woff2", weight: "900", style: "normal" },
  ],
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
    "Electrical Engineering",
    "UET Lahore",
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
  themeColor: "#4a413c",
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
        "Electrical Engineering",
        "C",
        "C++",
        "Python",
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: education[0].institution,
      },
      hasCredential: certifications.map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: c.name,
        credentialCategory: "certificate",
        recognizedBy: { "@type": "Organization", name: c.provider },
      })),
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
      className={`${satoshi.variable} ${clashDisplay.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-svh bg-ink text-paper antialiased">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-sm bg-accent-deep px-4 py-2 text-sm font-medium text-paper transition-transform focus-visible:translate-y-0"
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

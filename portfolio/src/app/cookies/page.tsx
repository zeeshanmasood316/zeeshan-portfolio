import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { identity } from "@/lib/content";

export const metadata: Metadata = {
  title: "Cookies",
  description: "How this site handles cookies — in short, it doesn't set any.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <>
      <Header />
      <main className="mx-auto min-h-svh max-w-3xl px-(--container-edge) py-32">
        <p className="text-eyebrow text-accent-light">Cookies</p>
        <h1 className="text-display-2 mt-4">This site doesn&apos;t set cookies.</h1>

        <div className="mt-10 flex flex-col gap-6 text-base leading-relaxed text-paper-soft sm:text-lg">
          <p>
            There is no analytics tracking, no advertising, and no third-party cookie of any kind
            on this site. It&apos;s a static portfolio: the pages you see are what get sent to
            your browser, with nothing running in the background to identify or follow you.
          </p>
          <p>
            Your browser may store its usual local mechanisms (for example, respecting your
            system&apos;s <code className="text-paper">prefers-reduced-motion</code> setting),
            but that&apos;s a browser preference, not a cookie set by this site.
          </p>
          <p>
            If that ever changes — for example, if analytics is added in the future — this page
            will be updated to say so accurately before it happens.
          </p>
          <p>
            Questions? Reach out at{" "}
            <a
              href={`mailto:${identity.email}`}
              className="text-accent-light underline underline-offset-4"
            >
              {identity.email}
            </a>
            .
          </p>
        </div>

        <Link
          href="/"
          className="text-eyebrow mt-16 inline-block border-b border-line pb-1 text-paper transition-colors hover:border-accent hover:text-accent-light"
        >
          ← Back home
        </Link>
      </main>
      <Footer />
    </>
  );
}

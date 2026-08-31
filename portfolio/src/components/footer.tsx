import Link from "next/link";
import { identity } from "@/lib/content";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line px-(--container-edge) py-10">
      <div className="mx-auto flex max-w-360 flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-paper">{identity.name}</p>
          <p className="text-eyebrow mt-1 text-mute">
            © {new Date().getFullYear()} — Built with Next.js &amp; React Three Fiber
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 sm:items-end">
          <a
            href={`mailto:${identity.email}`}
            className="text-lg text-paper transition-colors hover:text-accent-light sm:text-xl"
          >
            {identity.email}
          </a>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={identity.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-eyebrow rounded-sm border border-line px-4 py-2 text-paper transition-colors hover:border-accent hover:text-accent-light"
            >
              GitHub
            </a>
            <a
              href={identity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-eyebrow rounded-sm border border-line px-4 py-2 text-paper transition-colors hover:border-accent hover:text-accent-light"
            >
              LinkedIn
            </a>
            <Link
              href="/cookies"
              className="text-eyebrow px-2 py-2 text-mute transition-colors hover:text-accent-light"
            >
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

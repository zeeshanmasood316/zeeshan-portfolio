import Link from "next/link";
import { identity, socials } from "@/lib/content";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line px-(--container-edge) py-10">
      <div className="mx-auto flex max-w-360 flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-paper">{identity.name}</p>
          <p className="text-eyebrow mt-1 text-mute">
            © {new Date().getFullYear()} — Built with Next.js &amp; React Three Fiber
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="text-eyebrow text-mute transition-colors hover:text-accent"
            >
              {s.label}
            </a>
          ))}
          <Link href="/cookies" className="text-eyebrow text-mute transition-colors hover:text-accent">
            Cookies
          </Link>
        </nav>
      </div>
    </footer>
  );
}

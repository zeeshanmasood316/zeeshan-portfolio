"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { identity, nav } from "@/lib/content";

const monogram = identity.name
  .split(" ")
  .map((word) => word[0])
  .join("·");

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ink/85 backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-360 items-center justify-between px-(--container-edge) sm:h-20">
        <a
          href="#hero"
          className="text-eyebrow rounded-sm text-paper hover:text-accent focus-visible:text-accent"
        >
          {monogram}
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-eyebrow text-mute transition-colors hover:text-paper"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href={`mailto:${identity.email}`}
            className="text-eyebrow rounded-sm border border-line px-4 py-2 text-paper transition-colors hover:border-accent hover:text-accent"
          >
            Say hello
          </a>
        </div>

        <button
          type="button"
          className="text-eyebrow flex items-center gap-2 text-paper md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-line bg-ink px-(--container-edge) pb-8 pt-4 sm:top-20 md:hidden"
          >
            <nav className="flex flex-col gap-1">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-display-3 border-b border-line py-4 text-paper"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <a
              href={`mailto:${identity.email}`}
              className="text-eyebrow mt-6 inline-block rounded-sm border border-line px-4 py-3 text-accent"
            >
              {identity.email}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

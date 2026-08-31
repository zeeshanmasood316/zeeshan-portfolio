"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { identity, nav } from "@/lib/content";
import { ContactModal } from "@/components/contact-modal";
import { DURATION, EASE_PREMIUM } from "@/lib/motion";

const monogram = identity.name
  .split(" ")
  .map((word) => word[0])
  .join("·");

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const reduced = useReducedMotion();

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
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduced ? 0 : DURATION.base,
        delay: reduced ? 0 : 0.6,
        ease: EASE_PREMIUM,
      }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ink/85 backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-360 items-center justify-between px-(--container-edge) sm:h-20">
        <a
          href="#hero"
          className="text-eyebrow rounded-sm text-paper hover:text-accent-light focus-visible:text-accent-light"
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
          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={contactOpen}
            onClick={() => setContactOpen(true)}
            className={`text-eyebrow rounded-sm border px-4 py-2 transition-colors ${
              contactOpen
                ? "border-accent text-accent-light"
                : "border-line text-paper hover:border-accent hover:text-accent-light"
            }`}
          >
            Say hello
          </button>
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
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => {
                setMenuOpen(false);
                setContactOpen(true);
              }}
              className="text-eyebrow mt-6 inline-block rounded-sm border border-line px-4 py-3 text-accent-light"
            >
              Say hello
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactModal open={contactOpen} onOpenChange={setContactOpen} />
    </motion.header>
  );
}

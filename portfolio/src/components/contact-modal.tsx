"use client";

import { useMemo, useRef, useState, type FormEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { validateContactForm, hasErrors, type ContactFormData } from "@/lib/contact-validation";
import { DURATION, EASE_PREMIUM, STAGGER } from "@/lib/motion";

// Internal reveal choreography once the modal card itself has finished its
// own scale/opacity entrance: heading → description → fields/CTA, each
// picking up the "hidden"/"visible" state propagated from the container.
// initial/animate are always "hidden"/"visible" (never conditionally
// undefined) — see Reveal.tsx for why: an undefined target under reduced
// motion leaves the element stuck at the server's hidden-pose style
// forever, since React's hydration doesn't patch mismatched style
// attributes. Only the stagger/item timing collapses to 0 when reduced.
const staggerItem: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 },
};

type Status = "idle" | "sending" | "success" | "error";

const EMPTY_FORM: ContactFormData = { name: "", email: "", subject: "", message: "", company: "" };

const inputClass =
  "w-full border-b border-line bg-transparent py-2 text-paper placeholder:text-mute focus:border-accent-light focus:outline-none transition-colors";

function FieldLabel({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="text-eyebrow text-mute">
      {children}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  // Always reserves the same vertical space, whether or not there's an
  // error — letting it appear/disappear would shift everything below it,
  // which (very concretely, not just theoretically) can shove the submit
  // button out from under the pointer mid-click when a visitor blurs the
  // last field and clicks Send in one motion.
  return (
    <div className="mt-1 min-h-[1.25rem]">
      {message && (
        <p id={id} role="alert" className="text-sm text-accent-light">
          {message}
        </p>
      )}
    </div>
  );
}

export function ContactModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const reduced = useReducedMotion();
  const nameRef = useRef<HTMLInputElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  const [form, setForm] = useState<ContactFormData>(EMPTY_FORM);
  const [honeypot, setHoneypot] = useState("");
  const [touched, setTouched] = useState<Partial<Record<keyof ContactFormData, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Always derived fresh from `form` — never stored separately — so a field's
  // error is guaranteed to match its current value with no risk of a stale
  // closure re-applying an outdated validation result (which is exactly what
  // happened when this was manually synced via setState in each handler).
  const errors = useMemo(() => validateContactForm(form), [form]);
  // Only surface an error once the visitor has actually left that field —
  // showing it while they're still mid-keystroke would nag unnecessarily.
  const shown = (field: keyof ContactFormData) => (touched[field] ? errors[field] : undefined);

  function resetForm() {
    setForm(EMPTY_FORM);
    setHoneypot("");
    setTouched({});
    setStatus("idle");
    setErrorMessage("");
  }

  function handleOpenChange(next: boolean) {
    onOpenChange(next);
    if (!next) {
      // Let the exit animation play before wiping state.
      window.setTimeout(resetForm, 300);
    }
  }

  function updateField(field: keyof ContactFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleBlur(field: keyof ContactFormData) {
    setTouched((t) => ({ ...t, [field]: true }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    setTouched({ name: true, email: true, subject: true, message: true, company: true });

    if (hasErrors(errors)) {
      const firstInvalid = (["name", "email", "subject", "message"] as const).find(
        (f) => errors[f]
      );
      if (firstInvalid) {
        const el = document.getElementById(`contact-${firstInvalid}`);
        el?.focus();
      }
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website: honeypot }),
      });
      const data = await res.json().catch(() => null);

      if (res.ok && data?.ok) {
        setStatus("success");
        window.setTimeout(() => successHeadingRef.current?.focus(), 50);
        return;
      }

      // The server re-runs this exact same validation function, so a 400
      // here means our own `errors` (derived from the same `form`) already
      // reflects why — just surface it, no separate error state to merge.
      if (res.status === 400 && data?.errors) {
        setStatus("idle");
        return;
      }

      setErrorMessage(data?.error || "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setErrorMessage("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  const overlayTransition = reduced ? { duration: 0 } : { duration: DURATION.overlay, ease: "easeOut" as const };
  const contentTransition = reduced
    ? { duration: 0 }
    : { duration: DURATION.base, ease: EASE_PREMIUM };
  const staggerContainer: Variants = {
    hidden: {},
    visible: {
      transition: reduced
        ? { staggerChildren: 0, delayChildren: 0 }
        : { staggerChildren: STAGGER.tight, delayChildren: 0.1 },
    },
  };
  const itemTransition = reduced ? { duration: 0 } : { duration: DURATION.base, ease: EASE_PREMIUM };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-200 bg-ink/80 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={overlayTransition}
              />
            </Dialog.Overlay>

            {/* Plain, non-Content positioning layer — pointer-events-none so a
                click anywhere in this full-viewport flex box that isn't on
                the actual card passes through to the Overlay beneath it,
                which is what makes "click the backdrop to dismiss" work.
                Making Dialog.Content itself span the viewport would put that
                empty space inside Content's own DOM subtree, and Radix's
                outside-click detection would then (correctly, given that
                structure) treat it as an *inside* click and never dismiss. */}
            <div className="fixed inset-0 z-201 flex items-center justify-center p-4 pointer-events-none sm:p-6">
              <Dialog.Content
                asChild
                forceMount
                onOpenAutoFocus={(e) => {
                  e.preventDefault();
                  nameRef.current?.focus();
                }}
              >
                <motion.div
                  className="relative flex max-h-[85vh] w-full max-w-lg flex-col rounded-2xl border border-line bg-ink shadow-2xl pointer-events-auto"
                  initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 12 }}
                  animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 12 }}
                  transition={contentTransition}
                >
                  <div className="flex items-center justify-end p-4 sm:p-6">
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label="Close"
                        className="text-eyebrow flex h-9 w-9 items-center justify-center rounded-sm border border-line text-paper transition-colors hover:border-accent hover:text-accent-light"
                      >
                        <span aria-hidden="true">&times;</span>
                      </button>
                    </Dialog.Close>
                  </div>

                  <motion.div
                    className="overflow-y-auto px-6 pb-8 sm:px-10 sm:pb-10"
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                  >
                    {status === "success" && (
                      <motion.div variants={staggerItem} transition={itemTransition}>
                        <SuccessIcon />
                      </motion.div>
                    )}

                    {/* Title/Description stay mounted across both states so the
                        dialog always has an accessible name — Radix wires
                        aria-labelledby/aria-describedby to whatever's here. */}
                    <Dialog.Title asChild>
                      <motion.h2
                        variants={staggerItem}
                        transition={itemTransition}
                        ref={status === "success" ? successHeadingRef : undefined}
                        tabIndex={status === "success" ? -1 : undefined}
                        className={`text-display-2 text-paper focus:outline-none ${
                          status === "success" ? "mt-6" : ""
                        }`}
                      >
                        {status === "success" ? "Message sent." : "Let’s talk."}
                      </motion.h2>
                    </Dialog.Title>
                    <Dialog.Description asChild>
                      <motion.p
                        variants={staggerItem}
                        transition={itemTransition}
                        className="mt-3 max-w-sm text-paper-soft"
                      >
                        {status === "success"
                          ? "Thanks for reaching out — I’ll get back to you soon."
                          : "Have a project, question, or idea? Send me a message."}
                      </motion.p>
                    </Dialog.Description>

                    {status === "success" ? (
                      <motion.button
                        variants={staggerItem}
                        transition={itemTransition}
                        type="button"
                        onClick={resetForm}
                        className="text-eyebrow mt-8 border-b border-line pb-1 text-paper transition-colors hover:border-accent hover:text-accent-light"
                      >
                        Send another message
                      </motion.button>
                    ) : (
                      <>
                        <motion.form
                          variants={staggerItem}
                          transition={itemTransition}
                          className="mt-8 flex flex-col gap-6"
                          onSubmit={handleSubmit}
                          noValidate
                        >
                          {/* Honeypot — hidden from real visitors, left empty by them */}
                          <div
                            aria-hidden="true"
                            style={{ position: "absolute", left: "-9999px", top: "-9999px" }}
                          >
                            <label htmlFor="contact-website">Leave this field blank</label>
                            <input
                              id="contact-website"
                              name="website"
                              type="text"
                              tabIndex={-1}
                              autoComplete="off"
                              value={honeypot}
                              onChange={(e) => setHoneypot(e.target.value)}
                            />
                          </div>

                          <div className="grid gap-6 sm:grid-cols-2">
                            <div>
                              <FieldLabel htmlFor="contact-name">Name</FieldLabel>
                              <input
                                ref={nameRef}
                                id="contact-name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                placeholder="Your name"
                                className={inputClass}
                                value={form.name}
                                onChange={(e) => updateField("name", e.target.value)}
                                onBlur={() => handleBlur("name")}
                                aria-invalid={Boolean(shown("name"))}
                                aria-describedby={shown("name") ? "contact-name-error" : undefined}
                              />
                              <FieldError id="contact-name-error" message={shown("name")} />
                            </div>

                            <div>
                              <FieldLabel htmlFor="contact-email">Email</FieldLabel>
                              <input
                                id="contact-email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                placeholder="you@example.com"
                                className={inputClass}
                                value={form.email}
                                onChange={(e) => updateField("email", e.target.value)}
                                onBlur={() => handleBlur("email")}
                                aria-invalid={Boolean(shown("email"))}
                                aria-describedby={shown("email") ? "contact-email-error" : undefined}
                              />
                              <FieldError id="contact-email-error" message={shown("email")} />
                            </div>
                          </div>

                          <div>
                            <FieldLabel htmlFor="contact-company">Company / Organization (optional)</FieldLabel>
                            <input
                              id="contact-company"
                              name="company"
                              type="text"
                              autoComplete="organization"
                              placeholder="Where you work"
                              className={inputClass}
                              value={form.company}
                              onChange={(e) => updateField("company", e.target.value)}
                              onBlur={() => handleBlur("company")}
                              aria-invalid={Boolean(shown("company"))}
                              aria-describedby={shown("company") ? "contact-company-error" : undefined}
                            />
                            <FieldError id="contact-company-error" message={shown("company")} />
                          </div>

                          <div>
                            <FieldLabel htmlFor="contact-subject">Subject</FieldLabel>
                            <input
                              id="contact-subject"
                              name="subject"
                              type="text"
                              placeholder="What would you like to talk about?"
                              className={inputClass}
                              value={form.subject}
                              onChange={(e) => updateField("subject", e.target.value)}
                              onBlur={() => handleBlur("subject")}
                              aria-invalid={Boolean(shown("subject"))}
                              aria-describedby={shown("subject") ? "contact-subject-error" : undefined}
                            />
                            <FieldError id="contact-subject-error" message={shown("subject")} />
                          </div>

                          <div>
                            <FieldLabel htmlFor="contact-message">Message</FieldLabel>
                            <textarea
                              id="contact-message"
                              name="message"
                              rows={5}
                              placeholder="Tell me a little about your project, question, or idea..."
                              className={`${inputClass} resize-none`}
                              value={form.message}
                              onChange={(e) => updateField("message", e.target.value)}
                              onBlur={() => handleBlur("message")}
                              aria-invalid={Boolean(shown("message"))}
                              aria-describedby={shown("message") ? "contact-message-error" : undefined}
                            />
                            <FieldError id="contact-message-error" message={shown("message")} />
                          </div>

                          {status === "error" && (
                            <p role="alert" className="text-sm text-accent-light">
                              {errorMessage}
                            </p>
                          )}

                          <button
                            type="submit"
                            disabled={status === "sending"}
                            className="text-eyebrow mt-2 flex items-center justify-center gap-2 rounded-sm bg-accent-deep px-5 py-3 text-paper transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {status === "sending" ? (
                              <>
                                <svg
                                  className="h-3.5 w-3.5 animate-spin motion-reduce:animate-none"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  aria-hidden="true"
                                >
                                  <circle
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    strokeOpacity="0.3"
                                  />
                                  <path
                                    d="M22 12a10 10 0 0 0-10-10"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                  />
                                </svg>
                                Sending…
                              </>
                            ) : (
                              <>Send message →</>
                            )}
                          </button>
                        </motion.form>
                      </>
                    )}
                  </motion.div>
                </motion.div>
              </Dialog.Content>
            </div>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}

function SuccessIcon() {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: EASE_PREMIUM }}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-accent-light text-accent-light"
      aria-hidden="true"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 12.5 9.5 18 20 6"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}

// Central motion tokens — mirrors how globals.css's `@theme inline` block
// centralizes color tokens, so easing/duration/stagger values have one home
// instead of being repeated as magic numbers across every animated component.

/** Premium expo-out curve used for every deliberate, non-instant transition. */
export const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  /** Modal/overlay backdrop fades. */
  overlay: 0.25,
  /** Buttons, hovers, small UI transitions. */
  base: 0.35,
  /** Scroll-reveal fade-ups and masked image reveals. */
  reveal: 0.7,
  /** Hero-scale entrances. */
  hero: 0.9,
} as const;

export const STAGGER = {
  /** Tight stagger for closely related items (e.g. modal fields). */
  tight: 0.04,
  /** Default stagger step between sibling reveals. */
  base: 0.05,
  /** Loose stagger for word-by-word text reveals. */
  loose: 0.1,
} as const;

export const PARALLAX = {
  /** Hero image scroll parallax distance, in px. */
  hero: 30,
  /** Large project image scroll parallax distance, in px. */
  project: 15,
  /** Parallax distance is multiplied by this on narrow viewports. */
  mobileScale: 0.4,
} as const;

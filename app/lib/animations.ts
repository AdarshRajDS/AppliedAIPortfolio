export const EASE_OUT = "power4.out" as const;
export const EASE_IN_OUT = "power3.inOut" as const;

export const heroReveal = {
  y: 120,
  opacity: 0,
  duration: 1.2,
  stagger: 0.08,
  ease: EASE_OUT,
} as const;

export const fadeUp = {
  y: 48,
  opacity: 0,
  duration: 1,
  ease: EASE_OUT,
} as const;

export const imageHover = {
  scale: 1.06,
  duration: 0.9,
  ease: EASE_IN_OUT,
} as const;

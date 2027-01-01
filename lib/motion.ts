/**
 * Small maths helpers for scroll-driven motion.
 * Cinema scenes share these so easing stays the same from the hero to the laptop finale.
 */

/**
 * Keep a number inside a range.
 * Defaults to 0..1, which is the usual scroll-progress range.
 */
export function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value))
}

/**
 * Ease in and out with a cubic curve.
 * Used when a camera move should start and stop gently.
 */
export function easeInOut(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

/**
 * Ease out with a cubic curve.
 * Used when a pan or a fade should arrive softly.
 */
export function easeOut(t: number) {
  return 1 - Math.pow(1 - t, 3)
}

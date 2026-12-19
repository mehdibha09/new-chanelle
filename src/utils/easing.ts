/**
 * Easing functions. All map a normalized progress k in [0, 1] to an eased
 * value in [0, 1]. Conventions (docs/ANIMATION_CATALOG.md):
 * - easeOutCubic for assembly / appearance
 * - easeInOutCubic for tests / travel
 */

export type EasingFn = (k: number) => number;

export function linear(k: number): number {
  return k;
}

export function easeOutCubic(k: number): number {
  return 1 - Math.pow(1 - k, 3);
}

export function easeInCubic(k: number): number {
  return k * k * k;
}

export function easeInOutCubic(k: number): number {
  return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
}

export function easeOutBack(k: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2);
}

/** Smoothstep between two edges. */
export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

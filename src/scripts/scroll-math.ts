// Scrolltide AI Studio — scroll math helpers (patterns/engine.md)

export const clamp = (v: number, min = 0, max = 1): number => Math.min(max, Math.max(min, v));

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

/** Where v sits between a and b, clamped to 0–1. The unit every beat is written in. */
export const range = (v: number, a: number, b: number): number => clamp((v - a) / (b - a));

export const smoothstep = (t: number): number => t * t * (3 - 2 * t);

export const easeOutCubic = (t: number): number => 1 - (1 - t) ** 3;

export interface PinState {
  p: number;
  rect: DOMRect;
  vh: number;
}

/**
 * Progress through a tall section whose child is position: sticky.
 * 0 when the section's top meets the viewport top, 1 when the pinned child is about to unpin.
 */
export function pinProgress(el: HTMLElement): PinState {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight;
  return { p: clamp(-rect.top / Math.max(1, rect.height - vh)), rect, vh };
}

/**
 * Progress through an ordinary section as it travels from entering the bottom
 * of the viewport (0) to leaving the top of the viewport (1).
 */
export function viewportProgress(el: HTMLElement): PinState {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight;
  const total = Math.max(1, vh + rect.height);
  return { p: clamp((vh - rect.top) / total), rect, vh };
}

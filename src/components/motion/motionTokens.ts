export const ARCHITECTURAL_EASE = [0.16, 1, 0.3, 1] as const;
export const SILK_EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.2,
} as const;

export function getCappedStaggerDelay(index: number, stepSeconds = 0.07, maxSeconds = 0.28): number {
  return Math.min(index * stepSeconds, maxSeconds);
}

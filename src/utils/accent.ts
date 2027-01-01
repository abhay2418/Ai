import type { DuotoneShade } from '../types/content';

export interface ShadePalette {
  cssVar: string;
  badgeBg: string;
  badgeBorder: string;
  glow: string;
}

/**
 * Cohesive bold duotone Cobalt-Steel shade scale.
 * Four distinct intensity steps of ONE unified color family (zero rainbow clash).
 */
export const shadePalettes: Record<DuotoneShade, ShadePalette> = {
  s1: {
    cssVar: 'var(--tone-1)',
    badgeBg: 'rgba(147, 197, 253, 0.13)',
    badgeBorder: 'rgba(147, 197, 253, 0.34)',
    glow: 'radial-gradient(56% 56% at 50% 45%, rgba(147, 197, 253, 0.16), transparent 72%)',
  },
  s2: {
    cssVar: 'var(--tone-2)',
    badgeBg: 'rgba(96, 165, 250, 0.14)',
    badgeBorder: 'rgba(96, 165, 250, 0.36)',
    glow: 'radial-gradient(56% 56% at 50% 45%, rgba(96, 165, 250, 0.18), transparent 72%)',
  },
  s3: {
    cssVar: 'var(--tone-3)',
    badgeBg: 'rgba(59, 130, 246, 0.15)',
    badgeBorder: 'rgba(59, 130, 246, 0.38)',
    glow: 'radial-gradient(56% 56% at 50% 45%, rgba(59, 130, 246, 0.21), transparent 72%)',
  },
  s4: {
    cssVar: 'var(--tone-4)',
    badgeBg: 'rgba(37, 99, 235, 0.18)',
    badgeBorder: 'rgba(96, 165, 250, 0.44)',
    glow: 'radial-gradient(56% 56% at 50% 45%, rgba(37, 99, 235, 0.24), transparent 72%)',
  },
};

export const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

export const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

export interface ScrollTimelineState {
  /** 0 -> 1 across #intro */
  intro: number;
  /** 0 -> 1 continuously across About -> Work -> Credentials -> Contact */
  corridor: number;
  /** 0 -> 1 across #return-portal */
  closing: number;
  /** Individual chapter progresses (0 -> 1) for local 3D structure rotation */
  about: number;
  work: number;
  credentials: number;
}

/**
 * Single source of truth for scroll-driven cinematic progress.
 * Computes non-overlapping, deterministic progress values from live DOM landmarks.
 */
export function computeScrollTimeline(prefersReducedMotion: boolean): ScrollTimelineState {
  if (prefersReducedMotion || typeof window === 'undefined') {
    return { intro: 1, corridor: 0, closing: 0, about: 0, work: 0, credentials: 0 };
  }

  const scrollY = window.scrollY;
  const vh = window.innerHeight;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);

  const introEl = document.getElementById('intro');
  const aboutEl = document.getElementById('about');
  const workEl = document.getElementById('work');
  const credsEl = document.getElementById('credentials');
  const returnEl = document.getElementById('return-portal');

  const introSpan = introEl ? Math.max(1, introEl.offsetHeight - vh) : Math.max(1, vh * 2);
  const intro = clamp01(scrollY / introSpan);

  const returnStart = returnEl
    ? Math.max(introSpan + 1, returnEl.offsetTop - vh * 0.15)
    : maxScroll;
  const corridorSpan = Math.max(1, returnStart - introSpan);
  const corridor = scrollY <= introSpan ? 0 : clamp01((scrollY - introSpan) / corridorSpan);

  const closingSpan = Math.max(1, maxScroll - returnStart);
  const closing = returnEl && scrollY > returnStart ? clamp01((scrollY - returnStart) / closingSpan) : 0;

  const localProgress = (el: HTMLElement | null) => {
    if (!el) return 0;
    return clamp01((scrollY - el.offsetTop + vh * 0.4) / Math.max(1, el.offsetHeight));
  };

  return {
    intro,
    corridor,
    closing,
    about: localProgress(aboutEl),
    work: localProgress(workEl),
    credentials: localProgress(credsEl),
  };
}

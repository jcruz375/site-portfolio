export const MOTION_QUERIES = {
  REDUCED_MOTION: '(prefers-reduced-motion: reduce)',
  FINE_POINTER: '(pointer: fine)',
} as const;

export const PARALLAX_SELECTORS = {
  PROGRESS_BAR: '[data-parallax-progress]',
  SECTION_INDEX: '[data-parallax-index]',
  METRIC_CARD: '[data-parallax-metric]',
  PROJECTS_HEADER: '[data-parallax-projects-header]',
  MASONRY_PIN: '[data-parallax-pin]',
  PIN_BANNER: '[data-parallax-banner]',
  CURSOR_TARGET: '[data-cursor-label]',
} as const;

export const PARALLAX_ATTRIBUTES = {
  CURSOR_LABEL: 'data-cursor-label',
} as const;

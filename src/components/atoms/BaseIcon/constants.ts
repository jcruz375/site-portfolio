export const ICON_NAMES = {
  MAP_PIN: 'map-pin',
  FILE_DOWN: 'file-down',
  SLIDERS_HORIZONTAL: 'sliders-horizontal',
  GITHUB: 'github',
  LINKEDIN: 'linkedin',
  MAIL: 'mail',
  COPY: 'copy',
  CHECK: 'check',
  ARROW_UP_RIGHT: 'arrow-up-right',
  GLOBE: 'globe',
} as const;

export type TIconName = (typeof ICON_NAMES)[keyof typeof ICON_NAMES];

export interface IIconPath {
  d?: string;
  cx?: string;
  cy?: string;
  r?: string;
  x1?: string;
  y1?: string;
  x2?: string;
  y2?: string;
  rect?: { x: string; y: string; width: string; height: string; rx?: string; ry?: string };
  polyline?: string;
  tag: 'path' | 'circle' | 'line' | 'rect' | 'polyline';
}

export const ICON_SHAPES: Record<TIconName, IIconPath[]> = {
  'map-pin': [
    {
      tag: 'path',
      d: 'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
    },
    { tag: 'circle', cx: '12', cy: '10', r: '3' },
  ],
  'file-down': [
    { tag: 'path', d: 'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z' },
    { tag: 'path', d: 'M14 2v4a2 2 0 0 0 2 2h4' },
    { tag: 'path', d: 'M12 18v-6' },
    { tag: 'path', d: 'm9 15 3 3 3-3' },
  ],
  'sliders-horizontal': [
    { tag: 'line', x1: '21', x2: '14', y1: '4', y2: '4' },
    { tag: 'line', x1: '10', x2: '3', y1: '4', y2: '4' },
    { tag: 'line', x1: '21', x2: '12', y1: '12', y2: '12' },
    { tag: 'line', x1: '8', x2: '3', y1: '12', y2: '12' },
    { tag: 'line', x1: '21', x2: '16', y1: '20', y2: '20' },
    { tag: 'line', x1: '12', x2: '3', y1: '20', y2: '20' },
    { tag: 'line', x1: '14', x2: '14', y1: '2', y2: '6' },
    { tag: 'line', x1: '8', x2: '8', y1: '10', y2: '14' },
    { tag: 'line', x1: '16', x2: '16', y1: '18', y2: '22' },
  ],
  github: [
    {
      tag: 'path',
      d: 'M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4',
    },
    { tag: 'path', d: 'M9 18c-4.51 2-5-2-7-2' },
  ],
  linkedin: [
    {
      tag: 'path',
      d: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z',
    },
    { tag: 'rect', rect: { width: '4', height: '12', x: '2', y: '9' } },
    { tag: 'circle', cx: '4', cy: '4', r: '2' },
  ],
  mail: [
    { tag: 'rect', rect: { width: '20', height: '16', x: '2', y: '4', rx: '2' } },
    { tag: 'path', d: 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7' },
  ],
  copy: [
    { tag: 'rect', rect: { width: '14', height: '14', x: '8', y: '8', rx: '2', ry: '2' } },
    { tag: 'path', d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2' },
  ],
  check: [{ tag: 'path', d: 'M20 6 9 17l-5-5' }],
  'arrow-up-right': [
    { tag: 'path', d: 'M7 7h10v10' },
    { tag: 'path', d: 'M7 17 17 7' },
  ],
  globe: [
    { tag: 'circle', cx: '12', cy: '12', r: '10' },
    { tag: 'path', d: 'M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20' },
    { tag: 'path', d: 'M2 12h20' },
  ],
};

import type { IHeroMetric, TSectionId, TSectionIndex } from '@/stores/portfolio/props';

export interface IHeroSectionProps {
  sectionId: TSectionId;
  sectionIndex: TSectionIndex;
  eyebrow: string;
  tagline: string;
  headline: string;
  summary: string;
  highlights: string[];
  metrics: IHeroMetric[];
}

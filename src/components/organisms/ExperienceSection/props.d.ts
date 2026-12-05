import type { IExperience, TSectionId, TSectionIndex } from '@/stores/portfolio/props';

export interface IExperienceSectionProps {
  sectionId: TSectionId;
  sectionIndex: TSectionIndex;
  title: string;
  emptyState: string;
  cursorLabel: string;
  experiences: IExperience[];
}

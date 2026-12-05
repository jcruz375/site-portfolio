import type { IProject, TSectionId, TSectionIndex } from '@/stores/portfolio/props';

export interface IProjectsSectionProps {
  sectionId: TSectionId;
  sectionIndex: TSectionIndex;
  title: string;
  subtitle: string;
  visitLabel: string;
  viewCaseLabel: string;
  cursorLabel: string;
  emptyState: string;
  projects: IProject[];
}

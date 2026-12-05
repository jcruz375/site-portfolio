import type { IProject } from '@/stores/portfolio/props';

export interface IProjectCardProps {
  project: IProject;
  visitLabel: string;
  viewCaseLabel: string;
  cursorLabel: string;
}

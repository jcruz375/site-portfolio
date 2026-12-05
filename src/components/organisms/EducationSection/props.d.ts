import type { TSectionId, TSectionIndex } from '@/stores/portfolio/props';

export interface IEducationSectionProps {
  sectionId: TSectionId;
  sectionIndex: TSectionIndex;
  title: string;
  degreeLabel: string;
  degree: string;
  languagesLabel: string;
  languages: string;
}

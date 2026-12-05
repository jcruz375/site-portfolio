import type { IStackGroup, TSectionId, TSectionIndex } from '@/stores/portfolio/props';

export interface IStackSectionProps {
  sectionId: TSectionId;
  sectionIndex: TSectionIndex;
  title: string;
  groups: IStackGroup[];
}

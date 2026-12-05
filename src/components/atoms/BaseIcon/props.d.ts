import type { TIconName } from './constants';

export type TBaseIconSize = 'sm' | 'md';
export type TBaseIconTone = 'muted' | 'accent' | 'success' | 'inherit';

export interface IBaseIconProps {
  name: TIconName;
  size?: TBaseIconSize;
  tone?: TBaseIconTone;
}

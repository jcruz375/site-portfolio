export type TBaseCardVariant = 'surface' | 'canvas';
export type TBaseCardPadding = 'sm' | 'md' | 'lg';

export interface IBaseCardProps {
  variant?: TBaseCardVariant;
  padding?: TBaseCardPadding;
  isHoverable?: boolean;
  hasSpotlight?: boolean;
  hasTilt?: boolean;
  tag?: 'div' | 'section' | 'article';
}

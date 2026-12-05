export type TBaseCardVariant = 'surface' | 'canvas';
export type TBaseCardPadding = 'sm' | 'md' | 'lg';

export interface IBaseCardProps {
  variant?: TBaseCardVariant;
  padding?: TBaseCardPadding;
  isHoverable?: boolean;
  tag?: 'div' | 'section' | 'article';
}

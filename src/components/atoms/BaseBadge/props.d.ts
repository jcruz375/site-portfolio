export type TBaseBadgeVariant = 'default' | 'accent' | 'pill' | 'pill-accent';

export interface IBaseBadgeProps {
  label: string;
  variant?: TBaseBadgeVariant;
}

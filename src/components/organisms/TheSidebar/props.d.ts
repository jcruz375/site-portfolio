import type { TLocaleCode, TStackFilterKey } from '@/stores/portfolio/props';

export interface ITheSidebarEmits {
  (e: 'change-locale', locale: TLocaleCode): void;
  (e: 'open-command-palette'): void;
}

export interface ISidebarFilterItem {
  key: TStackFilterKey;
  label: string;
  isActive: boolean;
  buttonClass: string;
}

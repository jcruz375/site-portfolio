import type { TLocaleCode } from '@/stores/portfolio/props';

export interface ICommandPaletteProps {
  modelValue: boolean;
  locale: TLocaleCode;
}

export interface ICommandPaletteEmits {
  'update:modelValue': [value: boolean];
  'change-locale': [locale: TLocaleCode];
}

import type {
  LOCALES,
  PIN_ACCENT_TONES,
  PIN_CATEGORIES,
  PIN_SIZES,
  SECTION_IDS,
  SECTION_INDICES,
  STACK_FILTERS,
} from './constants';

export type TStackFilterKey = (typeof STACK_FILTERS)[keyof typeof STACK_FILTERS];

export type TLocaleCode = (typeof LOCALES)[keyof typeof LOCALES];

export type TSectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS];

export type TSectionIndex = (typeof SECTION_INDICES)[keyof typeof SECTION_INDICES];

export type TPinCategory = (typeof PIN_CATEGORIES)[keyof typeof PIN_CATEGORIES];

export type TPinSize = (typeof PIN_SIZES)[keyof typeof PIN_SIZES];

export type TPinAccentTone = (typeof PIN_ACCENT_TONES)[keyof typeof PIN_ACCENT_TONES];

export interface IHeroMetric {
  value: string;
  label: string;
}

export interface IProject {
  id: string;
  title: string;
  client: string;
  category: TPinCategory;
  categoryLabel: string;
  pinSize: TPinSize;
  accentTone: TPinAccentTone;
  coverLabel: string;
  banner?: string;
  url: string;
  stacks: string[];
  filterKeys: TStackFilterKey[];
  description: string;
  highlights?: string[];
}

export interface IExperience {
  id: string;
  company: string;
  url?: string;
  location?: string;
  role: string;
  period: string;
  filterKeys: TStackFilterKey[];
  highlights: string[];
}

export interface IStackGroup {
  title: string;
  items: string[];
}

export interface IFilterOption {
  key: TStackFilterKey;
  label: string;
  isActive: boolean;
}

export interface INavItem {
  id: TSectionId;
  href: string;
  index: TSectionIndex;
  label: string;
}

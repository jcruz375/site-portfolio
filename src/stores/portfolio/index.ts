import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { EMAIL_COPY_RESET_MS, LOCALES, PORTFOLIO_LINKS, STACK_FILTERS } from './constants';
import type { IExperience, IProject, TLocaleCode, TStackFilterKey } from './props';

export const usePortfolioStore = defineStore('portfolio', () => {
  const ACTIVE_FILTER = ref<TStackFilterKey>(STACK_FILTERS.ALL);
  const CURRENT_LOCALE = ref<TLocaleCode>(LOCALES.PT_BR);
  const IS_EMAIL_COPIED = ref<boolean>(false);

  const IS_PT_LOCALE = computed<boolean>(() => CURRENT_LOCALE.value === LOCALES.PT_BR);
  const IS_EN_LOCALE = computed<boolean>(() => CURRENT_LOCALE.value === LOCALES.EN_US);

  const SET_ACTIVE_FILTER = (filter: TStackFilterKey): void => {
    ACTIVE_FILTER.value = filter;
  };

  const SET_LOCALE = (locale: TLocaleCode): void => {
    CURRENT_LOCALE.value = locale;
  };

  const FILTER_PROJECTS = (projects: IProject[]): IProject[] => {
    if (ACTIVE_FILTER.value === STACK_FILTERS.ALL) {
      return projects;
    }
    return projects.filter((project: IProject) => project.filterKeys.includes(ACTIVE_FILTER.value));
  };

  const FILTER_EXPERIENCES = (experiences: IExperience[]): IExperience[] => {
    if (ACTIVE_FILTER.value === STACK_FILTERS.ALL) {
      return experiences;
    }
    return experiences.filter((experience: IExperience) =>
      experience.filterKeys.includes(ACTIVE_FILTER.value),
    );
  };

  const COPY_EMAIL = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_LINKS.EMAIL);
      IS_EMAIL_COPIED.value = true;
      setTimeout((): void => {
        IS_EMAIL_COPIED.value = false;
      }, EMAIL_COPY_RESET_MS);
    } catch {
      IS_EMAIL_COPIED.value = false;
    }
  };

  return {
    ACTIVE_FILTER,
    CURRENT_LOCALE,
    IS_EMAIL_COPIED,
    IS_PT_LOCALE,
    IS_EN_LOCALE,
    SET_ACTIVE_FILTER,
    SET_LOCALE,
    FILTER_PROJECTS,
    FILTER_EXPERIENCES,
    COPY_EMAIL,
  };
});

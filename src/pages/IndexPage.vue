<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';
import { BaseCustomCursor, BaseScrollProgress } from '@/components/atoms';
import { PortfolioTemplate } from '@/components/templates';
import {
  EducationSection,
  ExperienceSection,
  HeroSection,
  ProjectsSection,
  StackSection,
  TheSidebar,
} from '@/components/organisms';
import { useGsapParallax } from '@/composables';
import { usePortfolioStore } from '@/stores/portfolio';
import {
  LOCALES,
  LOCALE_ROUTES,
  SECTION_IDS,
  SECTION_INDICES,
} from '@/stores/portfolio/constants';
import type {
  IExperience,
  IHeroMetric,
  IProject,
  IStackGroup,
  TLocaleCode,
} from '@/stores/portfolio/props';

const i18n = useI18n();
const route = useRoute();
const router = useRouter();
const portfolioStore = usePortfolioStore();
const { ACTIVE_FILTER, CURRENT_LOCALE } = storeToRefs(portfolioStore);

const pageContainerRef = ref<HTMLElement | null>(null);
const { refreshParallax } = useGsapParallax(pageContainerRef);

const activeMessages = computed(() => i18n.messages.value[CURRENT_LOCALE.value]);
const heroHighlights = computed<string[]>(() => activeMessages.value?.hero.highlights ?? []);
const heroMetrics = computed<IHeroMetric[]>(() => activeMessages.value?.hero.metrics ?? []);
const allProjects = computed<IProject[]>(() => activeMessages.value?.projects.items ?? []);
const allExperiences = computed<IExperience[]>(() => activeMessages.value?.experience.items ?? []);
const stackGroups = computed<IStackGroup[]>(() => activeMessages.value?.stack.groups ?? []);

const filteredProjects = computed<IProject[]>(() =>
  portfolioStore.FILTER_PROJECTS(allProjects.value),
);

const filteredExperiences = computed<IExperience[]>(() =>
  portfolioStore.FILTER_EXPERIENCES(allExperiences.value),
);

const syncLocale = (nextLocale: TLocaleCode): void => {
  i18n.locale.value = nextLocale;
  portfolioStore.SET_LOCALE(nextLocale);
  document.documentElement.lang = nextLocale;
  document.title = i18n.t('meta.title');
};

const handleChangeLocale = (nextLocale: TLocaleCode): void => {
  syncLocale(nextLocale);
  const targetPath: string =
    nextLocale === LOCALES.EN_US ? LOCALE_ROUTES.EN_US : LOCALE_ROUTES.PT_BR;
  if (route.path !== targetPath) {
    void router.replace(targetPath);
  }
};

watch(
  () => route.meta.lang,
  (lang: unknown): void => {
    if (lang === LOCALES.EN_US || lang === LOCALES.PT_BR) {
      syncLocale(lang);
    }
  },
  { immediate: true },
);

watch([ACTIVE_FILTER, CURRENT_LOCALE], (): void => {
  void refreshParallax();
});
</script>

<template>
  <div ref="pageContainerRef">
    <PortfolioTemplate>
      <template #overlay>
        <BaseScrollProgress />
        <BaseCustomCursor />
      </template>

      <template #sidebar>
        <TheSidebar @change-locale="handleChangeLocale" />
      </template>

      <HeroSection
        :section-id="SECTION_IDS.HERO"
        :section-index="SECTION_INDICES.HERO"
        :eyebrow="i18n.t('hero.eyebrow')"
        :tagline="i18n.t('hero.tagline')"
        :headline="i18n.t('hero.headline')"
        :summary="i18n.t('hero.summary')"
        :highlights="heroHighlights"
        :metrics="heroMetrics"
      />

      <ProjectsSection
        :section-id="SECTION_IDS.PROJECTS"
        :section-index="SECTION_INDICES.PROJECTS"
        :title="i18n.t('projects.title')"
        :subtitle="i18n.t('projects.subtitle')"
        :visit-label="i18n.t('projects.visitApp')"
        :view-case-label="i18n.t('projects.viewCase')"
        :cursor-label="i18n.t('cursor.viewCase')"
        :empty-state="i18n.t('projects.emptyState')"
        :projects="filteredProjects"
      />

      <ExperienceSection
        :section-id="SECTION_IDS.EXPERIENCE"
        :section-index="SECTION_INDICES.EXPERIENCE"
        :title="i18n.t('experience.title')"
        :empty-state="i18n.t('experience.emptyState')"
        :cursor-label="i18n.t('cursor.openLink')"
        :experiences="filteredExperiences"
      />

      <StackSection
        :section-id="SECTION_IDS.STACK"
        :section-index="SECTION_INDICES.STACK"
        :title="i18n.t('stack.title')"
        :groups="stackGroups"
      />

      <EducationSection
        :section-id="SECTION_IDS.EDUCATION"
        :section-index="SECTION_INDICES.EDUCATION"
        :title="i18n.t('education.title')"
        :degree-label="i18n.t('education.degreeLabel')"
        :degree="i18n.t('education.degree')"
        :languages-label="i18n.t('education.languagesLabel')"
        :languages="i18n.t('education.languages')"
      />
    </PortfolioTemplate>
  </div>
</template>

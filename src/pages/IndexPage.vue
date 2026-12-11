<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useMeta } from 'quasar';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';
import { BaseCustomCursor, BaseScrollProgress } from '@/components/atoms';
import { PortfolioTemplate } from '@/components/templates';
import {
  CommandPalette,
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
  PORTFOLIO_LINKS,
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
const isCommandPaletteOpen = ref<boolean>(false);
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

const canonicalUrl = computed<string>(() =>
  CURRENT_LOCALE.value === LOCALES.EN_US
    ? `${PORTFOLIO_LINKS.PORTFOLIO_URL}/en`
    : `${PORTFOLIO_LINKS.PORTFOLIO_URL}/`,
);

const ogLocale = computed<string>(() =>
  CURRENT_LOCALE.value === LOCALES.EN_US ? 'en_US' : 'pt_BR',
);

const structuredData = computed<Record<string, unknown>>(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${PORTFOLIO_LINKS.PORTFOLIO_URL}/#person`,
      name: 'João Cruz',
      jobTitle: 'Full-Stack Developer',
      description: i18n.t('meta.description'),
      url: PORTFOLIO_LINKS.PORTFOLIO_URL,
      email: PORTFOLIO_LINKS.EMAIL,
      sameAs: [PORTFOLIO_LINKS.GITHUB_URL, PORTFOLIO_LINKS.LINKEDIN_URL],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'São Paulo',
        addressRegion: 'SP',
        addressCountry: 'BR',
      },
      knowsAbout: [
        'Vue.js',
        'Quasar',
        'React',
        'Next.js',
        'TypeScript',
        'Laravel',
        'PHP',
        'Node.js',
        'PostgreSQL',
        'Redis',
        'Docker',
        'RAG',
        'AI Systems',
      ],
    },
    {
      '@type': 'ProfilePage',
      '@id': `${canonicalUrl.value}#profilepage`,
      url: canonicalUrl.value,
      name: i18n.t('meta.title'),
      description: i18n.t('meta.description'),
      inLanguage: CURRENT_LOCALE.value,
      dateModified: '2026-12-04',
      mainEntity: {
        '@id': `${PORTFOLIO_LINKS.PORTFOLIO_URL}/#person`,
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${PORTFOLIO_LINKS.PORTFOLIO_URL}/#website`,
      url: PORTFOLIO_LINKS.PORTFOLIO_URL,
      name: 'João Cruz — Portfolio',
      inLanguage: [LOCALES.PT_BR, LOCALES.EN_US],
      publisher: {
        '@id': `${PORTFOLIO_LINKS.PORTFOLIO_URL}/#person`,
      },
    },
  ],
}));

useMeta(() => ({
  htmlAttr: {
    lang: CURRENT_LOCALE.value,
  },
  title: i18n.t('meta.title'),
  meta: {
    description: { name: 'description', content: i18n.t('meta.description') },
    robots: { name: 'robots', content: 'index, follow' },
    ogType: { property: 'og:type', content: 'profile' },
    ogTitle: { property: 'og:title', content: i18n.t('meta.title') },
    ogDescription: { property: 'og:description', content: i18n.t('meta.description') },
    ogUrl: { property: 'og:url', content: canonicalUrl.value },
    ogLocale: { property: 'og:locale', content: ogLocale.value },
    ogImage: {
      property: 'og:image',
      content: `${PORTFOLIO_LINKS.PORTFOLIO_URL}/og-image.jpg`,
    },
    twitterCard: { name: 'twitter:card', content: 'summary_large_image' },
    twitterTitle: { name: 'twitter:title', content: i18n.t('meta.title') },
    twitterDescription: { name: 'twitter:description', content: i18n.t('meta.description') },
    twitterImage: {
      name: 'twitter:image',
      content: `${PORTFOLIO_LINKS.PORTFOLIO_URL}/og-image.jpg`,
    },
  },
  link: {
    canonical: { rel: 'canonical', href: canonicalUrl.value },
    alternatePt: {
      rel: 'alternate',
      hreflang: 'pt-BR',
      href: `${PORTFOLIO_LINKS.PORTFOLIO_URL}/pt`,
    },
    alternateEn: {
      rel: 'alternate',
      hreflang: 'en-US',
      href: `${PORTFOLIO_LINKS.PORTFOLIO_URL}/en`,
    },
    alternateDefault: {
      rel: 'alternate',
      hreflang: 'x-default',
      href: `${PORTFOLIO_LINKS.PORTFOLIO_URL}/`,
    },
  },
  script: {
    ldJson: {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(structuredData.value),
    },
  },
}));

const syncLocale = (nextLocale: TLocaleCode): void => {
  i18n.locale.value = nextLocale;
  portfolioStore.SET_LOCALE(nextLocale);
  if (typeof document !== 'undefined') {
    document.documentElement.lang = nextLocale;
    document.title = i18n.t('meta.title');
  }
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
        <CommandPalette
          v-model="isCommandPaletteOpen"
          :locale="CURRENT_LOCALE"
          @change-locale="handleChangeLocale"
        />
      </template>

      <template #sidebar>
        <TheSidebar
          @change-locale="handleChangeLocale"
          @open-command-palette="isCommandPaletteOpen = true"
        />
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

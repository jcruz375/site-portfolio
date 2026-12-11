<script setup lang="ts">
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useI18n } from 'vue-i18n';
import { BaseCard, BaseIcon, ICON_NAMES } from '@/components/atoms';
import type { TIconName } from '@/components/atoms';
import { MOTION_QUERIES } from '@/composables';
import { usePortfolioStore } from '@/stores/portfolio';
import {
  LOCALES,
  PORTFOLIO_LINKS,
  SECTION_IDS,
  SECTION_INDICES,
  STACK_FILTERS,
} from '@/stores/portfolio/constants';
import type { INavItem, TSectionId, TStackFilterKey } from '@/stores/portfolio/props';
import type { ISidebarFilterItem, ITheSidebarEmits } from './props';

const emit = defineEmits<ITheSidebarEmits>();

const { t } = useI18n();
const portfolioStore = usePortfolioStore();
const { ACTIVE_FILTER, IS_EMAIL_COPIED, IS_EN_LOCALE, IS_PT_LOCALE } =
  storeToRefs(portfolioStore);

const ptButtonClass = computed<string>(() =>
  IS_PT_LOCALE.value
    ? 'the-sidebar__lang-btn the-sidebar__lang-btn--active'
    : 'the-sidebar__lang-btn',
);

const enButtonClass = computed<string>(() =>
  IS_EN_LOCALE.value
    ? 'the-sidebar__lang-btn the-sidebar__lang-btn--active'
    : 'the-sidebar__lang-btn',
);

const copyIconName = computed<TIconName>(() =>
  IS_EMAIL_COPIED.value ? ICON_NAMES.CHECK : ICON_NAMES.COPY,
);

const copyIconTone = computed<'success' | 'muted'>(() =>
  IS_EMAIL_COPIED.value ? 'success' : 'muted',
);

const navItems = computed<INavItem[]>(() => [
  {
    id: SECTION_IDS.HERO,
    href: `#${SECTION_IDS.HERO}`,
    index: SECTION_INDICES.HERO,
    label: t('sidebar.nav.hero'),
  },
  {
    id: SECTION_IDS.PROJECTS,
    href: `#${SECTION_IDS.PROJECTS}`,
    index: SECTION_INDICES.PROJECTS,
    label: t('sidebar.nav.projects'),
  },
  {
    id: SECTION_IDS.EXPERIENCE,
    href: `#${SECTION_IDS.EXPERIENCE}`,
    index: SECTION_INDICES.EXPERIENCE,
    label: t('sidebar.nav.experience'),
  },
  {
    id: SECTION_IDS.STACK,
    href: `#${SECTION_IDS.STACK}`,
    index: SECTION_INDICES.STACK,
    label: t('sidebar.nav.stack'),
  },
  {
    id: SECTION_IDS.EDUCATION,
    href: `#${SECTION_IDS.EDUCATION}`,
    index: SECTION_INDICES.EDUCATION,
    label: t('sidebar.nav.education'),
  },
]);

const filterOptions = computed<ISidebarFilterItem[]>(() => {
  const entries: Array<{ key: TStackFilterKey; label: string }> = [
    { key: STACK_FILTERS.ALL, label: t('sidebar.filters.all') },
    { key: STACK_FILTERS.VUE, label: t('sidebar.filters.vue') },
    { key: STACK_FILTERS.REACT, label: t('sidebar.filters.react') },
    { key: STACK_FILTERS.LARAVEL, label: t('sidebar.filters.laravel') },
    { key: STACK_FILTERS.NODE, label: t('sidebar.filters.node') },
  ];

  return entries.map((entry) => {
    const isActive: boolean = ACTIVE_FILTER.value === entry.key;
    return {
      key: entry.key,
      label: entry.label,
      isActive,
      buttonClass: isActive
        ? 'the-sidebar__filter-btn the-sidebar__filter-btn--active'
        : 'the-sidebar__filter-btn',
    };
  });
});

const handleSelectPt = (): void => {
  emit('change-locale', LOCALES.PT_BR);
};

const handleSelectEn = (): void => {
  emit('change-locale', LOCALES.EN_US);
};

const handleSelectFilter = (filterKey: TStackFilterKey): void => {
  portfolioStore.SET_ACTIVE_FILTER(filterKey);
};

const handleCopyEmail = async (): Promise<void> => {
  await portfolioStore.COPY_EMAIL();
};

const handleScrollToSection = (sectionId: TSectionId): void => {
  const targetEl: HTMLElement | null = document.getElementById(sectionId);
  if (!targetEl) {
    return;
  }
  const isReduced: boolean = window.matchMedia(MOTION_QUERIES.REDUCED_MOTION).matches;
  targetEl.scrollIntoView({
    behavior: isReduced ? 'auto' : 'smooth',
    block: 'start',
  });
  window.history.replaceState(null, '', `#${sectionId}`);
};
</script>

<template>
  <aside class="the-sidebar">
    <BaseCard padding="md" class="the-sidebar__card">
      <div class="the-sidebar__identity">
        <div class="the-sidebar__avatar">
          <img
            src="/assets/profile.jpg"
            :alt="t('sidebar.name')"
            class="the-sidebar__avatar-img"
            width="56"
            height="56"
          />
        </div>
        <div class="the-sidebar__identity-text">
          <p class="the-sidebar__name">{{ t('sidebar.name') }}</p>
          <p class="the-sidebar__role">{{ t('sidebar.role') }}</p>
          <p class="the-sidebar__timezone">GMT-3</p>
        </div>
      </div>

      <div class="the-sidebar__meta">
        <div class="the-sidebar__meta-row">
          <BaseIcon :name="ICON_NAMES.MAP_PIN" size="sm" tone="muted" />
          <span class="the-sidebar__meta-text">{{ t('sidebar.location') }}</span>
        </div>
        <div class="the-sidebar__meta-row">
          <span class="the-sidebar__status-indicator" aria-hidden="true">
            <span class="the-sidebar__status-ping" />
            <span class="the-sidebar__status-dot" />
          </span>
          <span class="the-sidebar__status-text">{{ t('sidebar.available') }}</span>
        </div>
      </div>

      <div class="the-sidebar__controls">
        <div class="the-sidebar__lang-row">
          <span class="the-sidebar__section-label">{{ t('sidebar.language') }}</span>
          <div class="the-sidebar__lang-group" role="group" aria-label="Language selector">
            <button type="button" :class="ptButtonClass" @click="handleSelectPt">PT</button>
            <button type="button" :class="enButtonClass" @click="handleSelectEn">EN</button>
          </div>
        </div>

        <div class="the-sidebar__resume-grid">
          <a
            :href="PORTFOLIO_LINKS.CV_PT_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="the-sidebar__resume-link"
            :data-cursor-label="t('cursor.openLink')"
          >
            <BaseIcon :name="ICON_NAMES.FILE_DOWN" size="sm" tone="accent" />
            <span>{{ t('sidebar.resumePt') }}</span>
          </a>
          <a
            :href="PORTFOLIO_LINKS.CV_EN_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="the-sidebar__resume-link"
            :data-cursor-label="t('cursor.openLink')"
          >
            <BaseIcon :name="ICON_NAMES.FILE_DOWN" size="sm" tone="accent" />
            <span>{{ t('sidebar.resumeEn') }}</span>
          </a>
        </div>

      </div>
    </BaseCard>

    <BaseCard padding="md" class="the-sidebar__card the-sidebar__card--nav">
      <span class="the-sidebar__section-label">{{ t('sidebar.navTitle') }}</span>
      <nav aria-label="Editorial index" class="the-sidebar__nav">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="item.href"
          class="the-sidebar__nav-link"
          @click.prevent="handleScrollToSection(item.id)"
        >
          <span class="the-sidebar__nav-index">{{ item.index }}</span>
          <span class="the-sidebar__nav-label">{{ item.label }}</span>
        </a>
      </nav>
    </BaseCard>

    <BaseCard padding="md" class="the-sidebar__card the-sidebar__card--filters">
      <div class="the-sidebar__card-heading">
        <BaseIcon :name="ICON_NAMES.SLIDERS_HORIZONTAL" size="sm" tone="muted" />
        <span class="the-sidebar__section-label">{{ t('sidebar.filterTitle') }}</span>
      </div>

      <div class="the-sidebar__filters">
        <button
          v-for="filter in filterOptions"
          :key="filter.key"
          type="button"
          :class="filter.buttonClass"
          @click="handleSelectFilter(filter.key)"
        >
          <span>{{ filter.label }}</span>
          <span v-if="filter.isActive" class="the-sidebar__filter-dot" aria-hidden="true" />
        </button>
      </div>
    </BaseCard>

    <BaseCard padding="md" class="the-sidebar__card">
      <span class="the-sidebar__section-label">{{ t('sidebar.linksTitle') }}</span>

      <div class="the-sidebar__links">
        <a
          :href="PORTFOLIO_LINKS.GITHUB_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="the-sidebar__contact-link"
          :data-cursor-label="t('cursor.openLink')"
        >
          <span class="the-sidebar__contact-main">
            <BaseIcon :name="ICON_NAMES.GITHUB" size="md" tone="muted" />
            <span>{{ PORTFOLIO_LINKS.GITHUB_LABEL }}</span>
          </span>
          <BaseIcon :name="ICON_NAMES.ARROW_UP_RIGHT" size="sm" tone="muted" />
        </a>

        <a
          :href="PORTFOLIO_LINKS.LINKEDIN_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="the-sidebar__contact-link"
          :data-cursor-label="t('cursor.openLink')"
        >
          <span class="the-sidebar__contact-main">
            <BaseIcon :name="ICON_NAMES.LINKEDIN" size="md" tone="muted" />
            <span>{{ PORTFOLIO_LINKS.LINKEDIN_LABEL }}</span>
          </span>
          <BaseIcon :name="ICON_NAMES.ARROW_UP_RIGHT" size="sm" tone="muted" />
        </a>

        <a
          :href="PORTFOLIO_LINKS.PORTFOLIO_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="the-sidebar__contact-link"
          :data-cursor-label="t('cursor.openLink')"
        >
          <span class="the-sidebar__contact-main">
            <BaseIcon :name="ICON_NAMES.GLOBE" size="md" tone="muted" />
            <span class="the-sidebar__email-text">{{ PORTFOLIO_LINKS.PORTFOLIO_LABEL }}</span>
          </span>
          <BaseIcon :name="ICON_NAMES.ARROW_UP_RIGHT" size="sm" tone="muted" />
        </a>

        <button
          type="button"
          class="the-sidebar__contact-link"
          :title="t('sidebar.copyEmail')"
          :data-cursor-label="t('cursor.copyEmail')"
          @click="handleCopyEmail"
        >
          <span class="the-sidebar__contact-main">
            <BaseIcon :name="ICON_NAMES.MAIL" size="md" tone="muted" />
            <span class="the-sidebar__email-text">{{ PORTFOLIO_LINKS.EMAIL }}</span>
          </span>
          <BaseIcon :name="copyIconName" size="sm" :tone="copyIconTone" />
        </button>
      </div>
    </BaseCard>
  </aside>
</template>

<style scoped lang="scss">
.the-sidebar {
  display: flex;
  flex-direction: column;
  gap: $space-5;

  &__card {
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    gap: $space-4;

    &--nav {
      display: none;
    }
  }

  &__identity {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: $space-3;
  }

  &__identity-text {
    display: flex;
    flex-direction: column;
    gap: $space-1;
    min-width: 0;
  }

  &__avatar {
    flex-shrink: 0;
    width: 56px;
    height: 56px;
    border-radius: 9999px;
    overflow: hidden;
    border: 2px solid $color-border-subtle;
    background-color: $color-bg-canvas;
  }

  &__avatar-img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
    object-position: center 15%;
  }

  &__name {
    font-family: $font-display;
    font-size: $font-size-xl;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: $color-text-primary;
  }

  &__role {
    font-size: $font-size-sm;
    font-weight: 500;
    color: $color-accent-primary;
  }

  &__timezone {
    font-size: $font-size-xs;
    font-weight: 500;
    color: $color-text-muted;
    letter-spacing: 0.04em;
  }

  &__meta {
    display: flex;
    flex-direction: column;
    gap: $space-2;
    font-size: $font-size-xs;
    color: $color-text-secondary;
  }

  &__meta-row {
    display: flex;
    align-items: center;
    gap: $space-2;
  }

  &__status-indicator {
    position: relative;
    display: inline-flex;
    width: $space-2;
    height: $space-2;
    margin-left: 0.125rem;
    margin-right: 0.25rem;
    flex-shrink: 0;
  }

  &__status-ping {
    position: absolute;
    inset: 0;
    border-radius: $radius-full;
    background-color: $color-status-online;
    opacity: 0.75;
    animation: sidebar-ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
  }

  &__status-dot {
    position: relative;
    display: inline-flex;
    width: $space-2;
    height: $space-2;
    border-radius: $radius-full;
    background-color: $color-status-online;

    &::after {
      content: '';
      position: absolute;
      inset: -3px;
      border-radius: $radius-full;
      border: 1px solid $color-status-online;
      opacity: 0;
      animation: status-pulse 2.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
    }
  }

  @keyframes status-pulse {
    0% {
      transform: scale(0.8);
      opacity: 0.7;
    }
    70%,
    100% {
      transform: scale(1.9);
      opacity: 0;
    }
  }

  &__status-text {
    color: $color-status-online;
    font-weight: 500;
  }

  &__controls {
    display: flex;
    flex-direction: column;
    gap: $space-3;
    padding-top: $space-3;
    border-top: 1px solid $color-border-subtle;
  }

  &__lang-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: $space-2;
  }

  &__section-label {
    font-family: $font-mono;
    font-size: $font-size-xs;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: $color-text-muted;
  }

  &__lang-group {
    display: inline-flex;
    padding: 0.125rem;
    border-radius: $radius-md;
    background-color: $color-bg-canvas;
    border: 1px solid $color-border-subtle;
  }

  &__lang-btn {
    padding: $space-1 $space-2-5;
    font-family: $font-mono;
    font-size: $font-size-xs;
    border-radius: $radius-sm;
    color: $color-text-secondary;
    cursor: pointer;
    transition:
      background-color $transition-fast,
      color $transition-fast;

    &--active {
      background-color: $color-bg-surface-hover;
      color: $color-accent-primary;
      font-weight: 600;
    }
  }

  &__lang-btn:hover {
    color: $color-text-primary;
  }

  &__resume-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: $space-2;
  }

  &__resume-link {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: $space-1;
    padding: $space-2 $space-3;
    border-radius: $radius-md;
    background-color: $color-bg-canvas;
    border: 1px solid $color-border-subtle;
    font-family: $font-mono;
    font-size: $font-size-xs;
    color: $color-text-primary;
    transition: background-color $transition-fast;
  }

  &__resume-link:hover {
    background-color: $color-bg-surface-hover;
  }

  &__nav {
    display: flex;
    flex-direction: column;
    gap: $space-1;
  }

  &__nav-link {
    display: flex;
    align-items: center;
    gap: $space-2-5;
    padding: $space-1 $space-2;
    border-radius: $radius-sm;
    font-size: $font-size-xs;
    color: $color-text-secondary;
    transition:
      background-color $transition-fast,
      color $transition-fast;
  }

  &__nav-link:hover {
    background-color: $color-bg-surface-hover;
    color: $color-text-primary;
  }

  &__nav-index {
    font-family: $font-mono;
    font-size: $font-size-2xs;
    color: $color-accent-primary;
  }

  &__card-heading {
    display: flex;
    align-items: center;
    gap: $space-2;
  }

  &__filters {
    display: flex;
    flex-direction: row;
    gap: $space-1;
    overflow-x: auto;
    padding-bottom: $space-1;
  }

  &__filter-btn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
    padding: $space-2 $space-3;
    border-radius: $radius-md;
    font-family: $font-mono;
    font-size: $font-size-xs;
    text-align: left;
    color: $color-text-secondary;
    background-color: $color-bg-canvas-muted;
    border: 1px solid transparent;
    cursor: pointer;
    transition:
      background-color $transition-fast,
      color $transition-fast,
      border-color $transition-fast;

    &--active {
      background-color: $color-bg-surface-hover;
      color: $color-accent-primary;
      border-color: $color-accent-primary-border;
      font-weight: 500;
    }
  }

  &__filter-btn:hover {
    background-color: $color-bg-surface-hover;
    color: $color-text-primary;
  }

  &__filter-dot {
    display: none;
    width: 0.375rem;
    height: 0.375rem;
    border-radius: $radius-full;
    background-color: $color-accent-primary;
  }

  &__links {
    display: flex;
    flex-direction: column;
    gap: $space-1;
  }

  &__contact-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: $space-2 $space-3;
    border-radius: $radius-md;
    font-size: $font-size-xs;
    color: $color-text-secondary;
    text-align: left;
    cursor: pointer;
    transition:
      background-color $transition-fast,
      color $transition-fast;
  }

  &__contact-link:hover {
    background-color: $color-bg-surface-hover;
    color: $color-text-primary;
  }

  &__contact-main {
    display: flex;
    align-items: center;
    gap: $space-2-5;
    min-width: 0;
  }

  &__email-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

@media (min-width: $breakpoint-lg) {
  .the-sidebar {
    position: sticky;
    top: $space-6;
    align-self: start;
    gap: $space-3;

    &__card {
      gap: $space-2-5;
      padding: $space-3 $space-4;

      &--nav {
        display: flex;
      }
    }

    &__nav,
    &__links {
      gap: $space-1;
    }

    &__filters {
      flex-direction: row;
      flex-wrap: wrap;
      overflow-x: visible;
      padding-bottom: 0;
      gap: $space-2;
    }

    &__filter-btn {
      width: auto;
    }

    &__filter-dot {
      display: inline-block;
    }
  }
}

.the-sidebar__card--filters {
  display: none;
}

@media (min-width: $breakpoint-lg) {
  .the-sidebar__card--filters {
    display: flex;
  }
}

@media (prefers-reduced-motion: reduce) {
  .the-sidebar {
    &__status-ping {
      animation: none;
    }
  }
}

@keyframes sidebar-ping {
  75%,
  100% {
    transform: scale(2);
    opacity: 0;
  }
}
</style>

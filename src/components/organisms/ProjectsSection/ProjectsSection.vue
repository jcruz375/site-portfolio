<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useI18n } from 'vue-i18n';
import gsap from 'gsap';
import { BaseCard, BaseIcon, BaseSectionIndex, ICON_NAMES } from '@/components/atoms';
import { ProjectCard } from '@/components/molecules';
import { MOTION_QUERIES } from '@/composables';
import { usePortfolioStore } from '@/stores/portfolio';
import { STACK_FILTERS } from '@/stores/portfolio/constants';
import type { TStackFilterKey } from '@/stores/portfolio/props';
import type { IProjectsSectionProps } from './props';

const props = defineProps<IProjectsSectionProps>();

const { t } = useI18n();
const portfolioStore = usePortfolioStore();
const { ACTIVE_FILTER } = storeToRefs(portfolioStore);

const filterOptions = computed(() => {
  const entries: Array<{ key: TStackFilterKey; label: string }> = [
    { key: STACK_FILTERS.ALL, label: t('sidebar.filters.all') },
    { key: STACK_FILTERS.VUE, label: t('sidebar.filters.vue') },
    { key: STACK_FILTERS.REACT, label: t('sidebar.filters.react') },
    { key: STACK_FILTERS.LARAVEL, label: t('sidebar.filters.laravel') },
    { key: STACK_FILTERS.NODE, label: t('sidebar.filters.node') },
  ];

  return entries.map((entry) => ({
    key: entry.key,
    label: entry.label,
    isActive: ACTIVE_FILTER.value === entry.key,
  }));
});

const handleSelectFilter = (filterKey: TStackFilterKey): void => {
  portfolioStore.SET_ACTIVE_FILTER(filterKey);
};

const hasProjects = computed<boolean>(() => props.projects.length > 0);
const masonryRef = ref<HTMLElement | null>(null);

watch(
  () => props.projects.map((p) => p.id).join(','),
  async () => {
    if (window.matchMedia(MOTION_QUERIES.REDUCED_MOTION).matches) {
      return;
    }
    await nextTick();
    const container = masonryRef.value;
    if (!container) return;

    const cards = container.querySelectorAll<HTMLElement>('.project-card');
    if (!cards.length) return;

    gsap.fromTo(
      cards,
      { y: 12, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.35,
        stagger: 0.025,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      },
    );
  },
);
</script>

<template>
  <section
    :id="props.sectionId"
    aria-labelledby="projects-heading"
    class="projects-section"
  >
    <div class="projects-section__header" data-parallax-projects-header>
      <div class="projects-section__heading-group">
        <span class="projects-section__index-tag">{{ props.sectionIndex }}</span>
        <h2 id="projects-heading" class="projects-section__title">{{ props.title }}</h2>
        <p class="projects-section__subtitle">{{ props.subtitle }}</p>
      </div>
      <BaseSectionIndex :index="props.sectionIndex" class="projects-section__editorial" />
    </div>

    <div class="projects-section__mobile-filters">
      <div class="projects-section__mobile-filters-header">
        <BaseIcon :name="ICON_NAMES.SLIDERS_HORIZONTAL" size="sm" tone="muted" />
        <span class="projects-section__mobile-filters-label">{{ t('sidebar.filterTitle') }}</span>
      </div>
      <div class="projects-section__mobile-filters-list">
        <button
          v-for="filter in filterOptions"
          :key="filter.key"
          type="button"
          :class="[
            'projects-section__mobile-filter-btn',
            filter.isActive ? 'projects-section__mobile-filter-btn--active' : '',
          ]"
          @click="handleSelectFilter(filter.key)"
        >
          <span>{{ filter.label }}</span>
          <span
            v-if="filter.isActive"
            class="projects-section__mobile-filter-dot"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>

    <div v-if="hasProjects" ref="masonryRef" class="projects-section__masonry">
      <ProjectCard
        v-for="project in props.projects"
        :key="project.id"
        :project="project"
        :visit-label="props.visitLabel"
        :view-case-label="props.viewCaseLabel"
        :cursor-label="props.cursorLabel"
      />
    </div>

    <BaseCard v-else padding="md" class="projects-section__empty">
      {{ props.emptyState }}
    </BaseCard>
  </section>
</template>

<style scoped lang="scss">
.projects-section {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: $space-5;

  &__header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: $space-4;
    padding-inline: $space-1;
  }

  &__mobile-filters {
    display: flex;
    flex-direction: column;
    gap: $space-2;
    padding: $space-3;
    background-color: $color-bg-surface;
    border: 1px solid $color-border-subtle;
    border-radius: $radius-xl;
  }

  &__mobile-filters-header {
    display: flex;
    align-items: center;
    gap: $space-2;
  }

  &__mobile-filters-label {
    font-family: $font-mono;
    font-size: $font-size-2xs;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: $color-text-muted;
  }

  &__mobile-filters-list {
    display: flex;
    flex-wrap: wrap;
    gap: $space-2;
  }

  &__mobile-filter-btn {
    display: inline-flex;
    align-items: center;
    gap: $space-1;
    padding: $space-1 $space-2-5;
    border-radius: $radius-full;
    border: 1px solid $color-border-subtle;
    background-color: $color-bg-canvas;
    color: $color-text-secondary;
    font-family: $font-mono;
    font-size: $font-size-xs;
    cursor: pointer;
    transition:
      background-color $transition-fast,
      border-color $transition-fast,
      color $transition-fast;

    &--active {
      background-color: $color-accent-primary-soft;
      border-color: $color-accent-primary-border;
      color: $color-text-primary;
    }
  }

  &__mobile-filter-dot {
    width: 6px;
    height: 6px;
    border-radius: $radius-full;
    background-color: $color-status-online;
  }

  @media (min-width: $breakpoint-lg) {
    &__mobile-filters {
      display: none;
    }
  }

  &__heading-group {
    display: flex;
    flex-direction: column;
    gap: $space-1;
  }

  &__index-tag {
    font-family: $font-mono;
    font-size: $font-size-xs;
    color: $color-accent-primary;
    letter-spacing: 0.08em;
  }

  &__title {
    font-family: $font-display;
    font-size: $font-size-xl;
    font-weight: 600;
    color: $color-text-primary;
  }

  &__subtitle {
    font-size: $font-size-xs;
    color: $color-text-muted;
  }

  &__editorial {
    display: none;
  }

  &__masonry {
    column-count: 1;
    column-gap: $space-5;
  }

  &__empty {
    font-size: $font-size-sm;
    color: $color-text-secondary;
  }
}

@media (min-width: $breakpoint-sm) {
  .projects-section {
    &__editorial {
      display: block;
    }

    &__masonry {
      column-count: 2;
    }
  }
}

@media (min-width: $breakpoint-xl) {
  .projects-section {
    &__masonry {
      column-count: 3;
    }
  }
}
</style>

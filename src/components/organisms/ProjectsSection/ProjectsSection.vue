<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import gsap from 'gsap';
import { BaseCard, BaseSectionIndex } from '@/components/atoms';
import { ProjectCard } from '@/components/molecules';
import { MOTION_QUERIES } from '@/composables';
import type { IProjectsSectionProps } from './props';

const props = defineProps<IProjectsSectionProps>();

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

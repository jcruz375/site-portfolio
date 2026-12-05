<script setup lang="ts">
import { computed } from 'vue';
import { BaseCard, BaseSectionIndex } from '@/components/atoms';
import { ExperienceCard } from '@/components/molecules';
import type { IExperienceSectionProps } from './props';

const props = defineProps<IExperienceSectionProps>();

const hasExperiences = computed<boolean>(() => props.experiences.length > 0);
</script>

<template>
  <section
    :id="props.sectionId"
    aria-labelledby="experience-heading"
    class="experience-section"
  >
    <div class="experience-section__header">
      <div class="experience-section__heading-group">
        <span class="experience-section__index-tag">{{ props.sectionIndex }}</span>
        <h2 id="experience-heading" class="experience-section__title">{{ props.title }}</h2>
      </div>
      <BaseSectionIndex :index="props.sectionIndex" class="experience-section__editorial" />
    </div>

    <div v-if="hasExperiences" class="experience-section__list">
      <ExperienceCard
        v-for="experience in props.experiences"
        :key="experience.id"
        :experience="experience"
        :cursor-label="props.cursorLabel"
      />
    </div>

    <BaseCard v-else padding="md" class="experience-section__empty">
      {{ props.emptyState }}
    </BaseCard>
  </section>
</template>

<style scoped lang="scss">
.experience-section {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: $space-4;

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

  &__editorial {
    display: none;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: $space-5;
  }

  &__empty {
    font-size: $font-size-sm;
    color: $color-text-secondary;
  }
}

@media (min-width: $breakpoint-sm) {
  .experience-section {
    &__editorial {
      display: block;
    }
  }
}
</style>

<script setup lang="ts">
import { BaseCard, BaseSectionIndex } from '@/components/atoms';
import type { IEducationSectionProps } from './props';

const props = defineProps<IEducationSectionProps>();
</script>

<template>
  <section
    :id="props.sectionId"
    aria-labelledby="education-heading"
    class="education-section"
  >
    <div class="education-section__header">
      <div class="education-section__heading-group">
        <span class="education-section__index-tag">{{ props.sectionIndex }}</span>
        <h2 id="education-heading" class="education-section__title">{{ props.title }}</h2>
      </div>
      <BaseSectionIndex :index="props.sectionIndex" class="education-section__editorial" />
    </div>

    <BaseCard padding="md" class="education-section__card">
      <div class="education-section__item">
        <span class="education-section__label">{{ props.degreeLabel }}</span>
        <p class="education-section__value">{{ props.degree }}</p>
      </div>
      <div class="education-section__item">
        <span class="education-section__label">{{ props.languagesLabel }}</span>
        <p class="education-section__value">{{ props.languages }}</p>
      </div>
    </BaseCard>
  </section>
</template>

<style scoped lang="scss">
.education-section {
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

  &__card {
    display: grid;
    grid-template-columns: 1fr;
    gap: $space-5;
  }

  &__item {
    display: flex;
    flex-direction: column;
    gap: $space-1;
  }

  &__label {
    font-family: $font-mono;
    font-size: $font-size-xs;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: $color-text-muted;
  }

  &__value {
    font-size: $font-size-sm;
    font-weight: 500;
    color: $color-text-primary;
  }
}

@media (min-width: $breakpoint-sm) {
  .education-section {
    &__editorial {
      display: block;
    }

    &__card {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
}
</style>

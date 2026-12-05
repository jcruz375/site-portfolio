<script setup lang="ts">
import { BaseSectionIndex } from '@/components/atoms';
import { StackGroupCard } from '@/components/molecules';
import type { IStackSectionProps } from './props';

const props = defineProps<IStackSectionProps>();
</script>

<template>
  <section :id="props.sectionId" aria-labelledby="stack-heading" class="stack-section">
    <div class="stack-section__header">
      <div class="stack-section__heading-group">
        <span class="stack-section__index-tag">{{ props.sectionIndex }}</span>
        <h2 id="stack-heading" class="stack-section__title">{{ props.title }}</h2>
      </div>
      <BaseSectionIndex :index="props.sectionIndex" class="stack-section__editorial" />
    </div>

    <div class="stack-section__grid">
      <StackGroupCard v-for="(group, index) in props.groups" :key="index" :group="group" />
    </div>
  </section>
</template>

<style scoped lang="scss">
.stack-section {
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

  &__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: $space-5;
  }
}

@media (min-width: $breakpoint-sm) {
  .stack-section {
    &__editorial {
      display: block;
    }

    &__grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
}

@media (min-width: $breakpoint-xl) {
  .stack-section {
    &__grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
}
</style>

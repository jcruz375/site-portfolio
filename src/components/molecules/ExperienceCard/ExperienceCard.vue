<script setup lang="ts">
import { computed } from 'vue';
import { BaseCard, BaseIcon, ICON_NAMES } from '@/components/atoms';
import type { IExperienceCardProps } from './props';

const props = defineProps<IExperienceCardProps>();

const hasUrl = computed<boolean>(() => Boolean(props.experience.url));

const periodMeta = computed<string>(() =>
  props.experience.location
    ? `${props.experience.period} • ${props.experience.location}`
    : props.experience.period,
);
</script>

<template>
  <BaseCard tag="article" padding="lg" class="experience-card">
    <div class="experience-card__header">
      <div class="experience-card__identity">
        <a
          v-if="hasUrl"
          :href="props.experience.url"
          target="_blank"
          rel="noopener noreferrer"
          class="experience-card__company-link"
          :data-cursor-label="props.cursorLabel"
        >
          <h3 class="experience-card__company">{{ props.experience.company }}</h3>
          <BaseIcon :name="ICON_NAMES.ARROW_UP_RIGHT" size="sm" tone="accent" />
        </a>
        <h3 v-else class="experience-card__company">{{ props.experience.company }}</h3>
        <p class="experience-card__role">{{ props.experience.role }}</p>
      </div>
      <span class="experience-card__period">{{ periodMeta }}</span>
    </div>

    <ul class="experience-card__list">
      <li
        v-for="(item, index) in props.experience.highlights"
        :key="index"
        class="experience-card__item"
      >
        <span class="experience-card__bullet" aria-hidden="true">●</span>
        <span class="experience-card__text">{{ item }}</span>
      </li>
    </ul>
  </BaseCard>
</template>

<style scoped lang="scss">
.experience-card {
  display: flex;
  flex-direction: column;
  gap: $space-3;

  &__header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: $space-2;
  }

  &__identity {
    display: flex;
    flex-direction: column;
    gap: $space-1;
  }

  &__company-link {
    display: inline-flex;
    align-items: center;
    gap: $space-1;
    align-self: flex-start;
    transition: opacity $transition-fast;
  }

  &__company-link:hover {
    opacity: 0.85;
    text-decoration: underline;
    text-decoration-color: $color-accent-primary;
  }

  &__company {
    font-family: $font-display;
    font-size: $font-size-base;
    font-weight: 600;
    color: $color-text-primary;
  }

  &__role {
    font-size: $font-size-sm;
    font-weight: 500;
    color: $color-accent-primary;
  }

  &__period {
    font-family: $font-mono;
    font-size: $font-size-xs;
    color: $color-text-muted;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: $space-2;
    margin-top: $space-1;
  }

  &__item {
    display: flex;
    align-items: flex-start;
    gap: $space-2-5;
    font-size: $font-size-sm;
    color: $color-text-secondary;
    line-height: 1.6;
  }

  &__bullet {
    color: $color-accent-primary;
    font-size: 0.5rem;
    margin-top: 0.45rem;
    flex-shrink: 0;
  }

  &__text {
    flex: 1;
  }
}
</style>

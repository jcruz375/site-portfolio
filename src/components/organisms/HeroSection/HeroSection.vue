<script setup lang="ts">
import { BaseBadge, BaseCard, BaseSectionIndex } from '@/components/atoms';
import { MetricCard } from '@/components/molecules';
import type { IHeroSectionProps } from './props';

const props = defineProps<IHeroSectionProps>();
</script>

<template>
  <BaseCard
    :id="props.sectionId"
    tag="section"
    padding="lg"
    aria-labelledby="hero-heading"
    class="hero-section"
  >
    <div class="hero-section__top">
      <div class="hero-section__content">
        <span class="hero-section__eyebrow">{{ props.sectionIndex }} — {{ props.eyebrow }}</span>
        <p class="hero-section__tagline">{{ props.tagline }}</p>
        <h2 id="hero-heading" class="hero-section__headline">{{ props.headline }}</h2>
        <p class="hero-section__summary">{{ props.summary }}</p>
      </div>
      <BaseSectionIndex :index="props.sectionIndex" class="hero-section__editorial" />
    </div>

    <div class="hero-section__highlights">
      <BaseBadge
        v-for="item in props.highlights"
        :key="item"
        :label="item"
        variant="pill-accent"
      />
    </div>

    <div class="hero-section__metrics">
      <div
        v-for="(metric, index) in props.metrics"
        :key="index"
        class="hero-section__metric-slot"
        data-parallax-metric
      >
        <MetricCard :metric="metric" />
      </div>
    </div>
  </BaseCard>
</template>

<style scoped lang="scss">
.hero-section {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: $space-5;
  overflow: hidden;

  &__top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: $space-4;
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: $space-2-5;
  }

  &__eyebrow {
    font-family: $font-mono;
    font-size: $font-size-xs;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: $color-accent-primary;
  }

  &__tagline {
    font-family: $font-mono;
    font-size: $font-size-xs;
    color: $color-accent-warm;
    line-height: 1.5;
  }

  &__headline {
    font-family: $font-display;
    font-size: $font-size-2xl;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.25;
    color: $color-text-primary;
  }

  &__summary {
    font-size: $font-size-sm;
    color: $color-text-secondary;
    line-height: 1.65;
    max-width: 48rem;
  }

  &__editorial {
    display: none;
  }

  &__highlights {
    display: flex;
    flex-wrap: wrap;
    gap: $space-2;
  }

  &__metrics {
    display: grid;
    grid-template-columns: 1fr;
    gap: $space-4;
  }

  &__metric-slot {
    will-change: transform;
  }
}

@media (min-width: $breakpoint-sm) {
  .hero-section {
    &__editorial {
      display: block;
    }

    &__headline {
      font-size: $font-size-3xl;
    }

    &__summary {
      font-size: $font-size-base;
    }

    &__metrics {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
}
</style>

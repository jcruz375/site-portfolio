<script setup lang="ts">
import { onMounted, ref } from 'vue';
import gsap from 'gsap';
import { BaseBadge, BaseCard, BaseSectionIndex } from '@/components/atoms';
import { MetricCard } from '@/components/molecules';
import { MOTION_QUERIES } from '@/composables';
import type { IHeroSectionProps } from './props';

const props = defineProps<IHeroSectionProps>();
const heroRef = ref<HTMLElement | null>(null);

onMounted(() => {
  if (window.matchMedia(MOTION_QUERIES.REDUCED_MOTION).matches) {
    return;
  }

  const root = heroRef.value;
  if (!root) return;

  const targets = root.querySelectorAll<HTMLElement>('[data-hero-enter]');
  if (targets.length) {
    gsap.from(targets, {
      y: 14,
      opacity: 0,
      duration: 0.55,
      stagger: 0.07,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }

  const metricValues = root.querySelectorAll<HTMLElement>('.metric-card__value');
  metricValues.forEach((el) => {
    const raw = el.textContent?.trim() ?? '';
    const match = raw.match(/^([+-]?)(\d+)(.*)$/);
    if (!match) return;

    const prefix = match[1] ?? '';
    const targetNum = Number(match[2]);
    const suffix = match[3] ?? '';
    const counter = { val: 0 };

    gsap.to(counter, {
      val: targetNum,
      duration: 1.1,
      delay: 0.25,
      ease: 'power2.out',
      onUpdate: () => {
        el.textContent = `${prefix}${Math.round(counter.val)}${suffix}`;
      },
    });
  });
});
</script>

<template>
  <div ref="heroRef">
    <BaseCard
      :id="props.sectionId"
      tag="section"
      padding="lg"
      aria-labelledby="hero-heading"
      class="hero-section"
    >
      <div class="hero-section__top">
        <div class="hero-section__content">
          <span class="hero-section__eyebrow" data-hero-enter>{{ props.sectionIndex }} — {{ props.eyebrow }}</span>
          <p class="hero-section__tagline" data-hero-enter>{{ props.tagline }}</p>
          <h1 id="hero-heading" class="hero-section__headline" data-hero-enter>{{ props.headline }}</h1>
          <p class="hero-section__summary" data-hero-enter>{{ props.summary }}</p>
        </div>
        <BaseSectionIndex :index="props.sectionIndex" class="hero-section__editorial" />
      </div>

      <div class="hero-section__highlights" data-hero-enter>
        <BaseBadge
          v-for="item in props.highlights"
          :key="item"
          :label="item"
          variant="pill-accent"
        />
      </div>

      <div class="hero-section__metrics" data-hero-enter>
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
  </div>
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
    font-size: clamp(1.625rem, 3.2vw, 2.5rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.15;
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

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BaseCard, BaseSectionIndex } from '@/components/atoms';
import { ExperienceCard } from '@/components/molecules';
import { MOTION_QUERIES } from '@/composables';
import type { IExperienceSectionProps } from './props';

const props = defineProps<IExperienceSectionProps>();

const timelineRef = ref<HTMLElement | null>(null);
const timelineFillRef = ref<HTMLElement | null>(null);
let gsapContext: gsap.Context | null = null;

const hasExperiences = computed<boolean>(() => props.experiences.length > 0);

onMounted(() => {
  if (typeof window === 'undefined') return;
  if (window.matchMedia(MOTION_QUERIES.REDUCED_MOTION).matches) return;
  if (!timelineRef.value || !timelineFillRef.value) return;

  gsap.registerPlugin(ScrollTrigger);

  gsapContext = gsap.context(() => {
    gsap.fromTo(
      timelineFillRef.value,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        transformOrigin: 'top center',
        scrollTrigger: {
          trigger: timelineRef.value,
          start: 'top 75%',
          end: 'bottom 70%',
          scrub: 0.4,
        },
      },
    );
  }, timelineRef.value);
});

onBeforeUnmount(() => {
  gsapContext?.revert();
  gsapContext = null;
});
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

    <div v-if="hasExperiences" ref="timelineRef" class="experience-section__timeline">
      <div class="experience-section__timeline-track" aria-hidden="true">
        <div ref="timelineFillRef" class="experience-section__timeline-fill" />
      </div>
      <div class="experience-section__list">
        <div
          v-for="experience in props.experiences"
          :key="experience.id"
          class="experience-section__item"
        >
          <span class="experience-section__node" aria-hidden="true" />
          <ExperienceCard
            :experience="experience"
            :cursor-label="props.cursorLabel"
          />
        </div>
      </div>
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

  &__timeline {
    position: relative;
    padding-left: $space-5;
  }

  &__timeline-track {
    position: absolute;
    left: 5px;
    top: $space-4;
    bottom: $space-4;
    width: 2px;
    background-color: $color-border-subtle;
    border-radius: $radius-full;
    overflow: hidden;
  }

  &__timeline-fill {
    width: 100%;
    height: 100%;
    background: linear-gradient(180deg, $color-status-online 0%, $color-accent-primary 100%);
    transform-origin: top center;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: $space-5;
  }

  &__item {
    position: relative;
  }

  &__node {
    position: absolute;
    left: calc(-#{$space-5} + 1px);
    top: $space-6;
    width: 10px;
    height: 10px;
    border-radius: $radius-full;
    background-color: $color-bg-canvas;
    border: 2px solid $color-status-online;
    z-index: 1;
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

<script setup lang="ts">
import { computed } from 'vue';
import { BaseBadge, BaseIcon, ICON_NAMES } from '@/components/atoms';
import type { TBaseBadgeVariant } from '@/components/atoms';
import { FEATURED_PROJECT_ID, PIN_CATEGORIES } from '@/stores/portfolio/constants';
import type { IProjectCardProps } from './props';

const props = defineProps<IProjectCardProps>();

const hasUrl = computed<boolean>(() => Boolean(props.project.url));

const hasBanner = computed<boolean>(() => Boolean(props.project.banner));

const projectHighlights = computed<string[]>(() => props.project.highlights ?? []);

const hasHighlights = computed<boolean>(() => projectHighlights.value.length > 0);

const badgeVariant = computed<TBaseBadgeVariant>(() =>
  props.project.id === FEATURED_PROJECT_ID ? 'pill-accent' : 'pill',
);

const actionLabel = computed<string>(() =>
  props.project.category === PIN_CATEGORIES.SAAS ? props.visitLabel : props.viewCaseLabel,
);

const cardClass = computed<string>(() => {
  const classes: string[] = ['project-card', `project-card--${props.project.pinSize}`];
  if (hasBanner.value) {
    classes.push('project-card--has-banner');
  }
  return classes.join(' ');
});

const coverClass = computed<string>(
  () => `project-card__cover project-card__cover--${props.project.accentTone}`,
);

const coverDotClass = computed<string>(
  () => `project-card__cover-dot project-card__cover-dot--${props.project.accentTone}`,
);
</script>

<template>
  <article :class="cardClass" data-parallax-pin :data-cursor-label="props.cursorLabel">
    <template v-if="hasBanner">
      <div class="project-card__media">
        <img
          :src="props.project.banner"
          :alt="props.project.title"
          width="640"
          height="400"
          loading="lazy"
          decoding="async"
          class="project-card__media-image"
        />
      </div>

      <div class="project-card__body">
        <div class="project-card__cover-top">
          <BaseBadge :label="props.project.categoryLabel" :variant="badgeVariant" />
          <span class="project-card__client">{{ props.project.client }}</span>
        </div>

        <h3 class="project-card__title">{{ props.project.title }}</h3>
        <p class="project-card__description">{{ props.project.description }}</p>
      </div>

      <div class="project-card__footer">
        <div class="project-card__stacks">
          <BaseBadge
            v-for="tech in props.project.stacks"
            :key="tech"
            :label="tech"
            variant="default"
            class="project-card__tag"
          />
        </div>

        <a
          v-if="hasUrl"
          :href="props.project.url"
          target="_blank"
          rel="noopener noreferrer"
          class="project-card__action"
          :data-cursor-label="actionLabel"
        >
          <span>{{ actionLabel }}</span>
          <BaseIcon :name="ICON_NAMES.ARROW_UP_RIGHT" size="sm" tone="accent" />
        </a>
      </div>
    </template>

    <template v-else>
      <div :class="coverClass">
        <div class="project-card__cover-top">
          <BaseBadge :label="props.project.categoryLabel" :variant="badgeVariant" />
          <span :class="coverDotClass" aria-hidden="true" />
        </div>
        <span class="project-card__cover-label">{{ props.project.coverLabel }}</span>

        <div
          v-if="props.project.coverLabel?.toLowerCase().includes('rag')"
          class="project-card__pipeline"
          aria-hidden="true"
        >
          <span class="project-card__pipeline-node">Query</span>
          <span class="project-card__pipeline-track">
            <span class="project-card__pipeline-pulse" />
          </span>
          <span class="project-card__pipeline-node project-card__pipeline-node--core">RAG</span>
          <span class="project-card__pipeline-track">
            <span class="project-card__pipeline-pulse project-card__pipeline-pulse--delayed" />
          </span>
          <span class="project-card__pipeline-node">Guardrails</span>
        </div>
      </div>

      <div class="project-card__body">
        <div class="project-card__heading">
          <h3 class="project-card__title">{{ props.project.title }}</h3>
          <span class="project-card__client">{{ props.project.client }}</span>
        </div>

        <p class="project-card__description">{{ props.project.description }}</p>

        <ul v-if="hasHighlights" class="project-card__highlights">
          <li
            v-for="(item, index) in projectHighlights"
            :key="index"
            class="project-card__highlight-item"
          >
            <span class="project-card__highlight-bullet" aria-hidden="true">●</span>
            <span class="project-card__highlight-text">{{ item }}</span>
          </li>
        </ul>
      </div>

      <div class="project-card__footer">
        <div class="project-card__stacks">
          <BaseBadge
            v-for="tech in props.project.stacks"
            :key="tech"
            :label="tech"
            variant="default"
            class="project-card__tag"
          />
        </div>

        <a
          v-if="hasUrl"
          :href="props.project.url"
          target="_blank"
          rel="noopener noreferrer"
          class="project-card__action"
          :data-cursor-label="actionLabel"
        >
          <span>{{ actionLabel }}</span>
          <BaseIcon :name="ICON_NAMES.ARROW_UP_RIGHT" size="sm" tone="accent" />
        </a>
      </div>
    </template>
  </article>
</template>

<style scoped lang="scss">
.project-card {
  position: relative;
  display: flex;
  flex-direction: column;
  break-inside: avoid;
  margin-bottom: $space-5;
  border-radius: $radius-xl;
  background-color: $color-bg-surface;
  border: 1px solid $color-border-subtle;
  overflow: hidden;
  will-change: transform;
  transition:
    transform $transition-smooth,
    border-color $transition-fast,
    background-color $transition-fast;

  &:hover {
    transform: translateY(-2px);
    border-color: $color-border-hover;
    background-color: $color-bg-surface-hover;

    .project-card__media-image {
      transform: scale(1.02);
    }
  }

  &__media {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    border-bottom: 1px solid $color-border-subtle;
    background-color: $color-bg-canvas;
  }

  &__media-image {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
    transition: transform $transition-smooth;
  }

  &__cover {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: $space-4;
    padding: $space-4 $space-5;
    border-bottom: 1px solid $color-border-subtle;
    background-color: $color-bg-canvas;
    background-image: radial-gradient($color-grid-pattern 1px, transparent 1px);
    background-size: 14px 14px;

    &--primary {
      border-top: 2px solid $color-accent-primary;
    }

    &--warm {
      border-top: 2px solid $color-accent-warm;
    }

    &--online {
      border-top: 2px solid $color-status-online;
    }
  }

  &__cover-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: $space-2;
  }

  &__cover-dot {
    width: $space-2;
    height: $space-2;
    border-radius: $radius-full;

    &--primary {
      background-color: $color-accent-primary;
    }

    &--warm {
      background-color: $color-accent-warm;
    }

    &--online {
      background-color: $color-status-online;
    }
  }

  &__cover-label {
    font-family: $font-mono;
    font-size: $font-size-2xs;
    letter-spacing: 0.08em;
    color: $color-text-muted;
  }

  &__pipeline {
    display: flex;
    align-items: center;
    gap: $space-2;
    margin-top: $space-1;
  }

  &__pipeline-node {
    font-family: $font-mono;
    font-size: 0.625rem;
    color: $color-text-secondary;
    padding: 0.125rem $space-2;
    border: 1px solid $color-border-subtle;
    border-radius: $radius-sm;
    background-color: $color-bg-surface;

    &--core {
      color: $color-text-primary;
      border-color: $color-border-hover;
    }
  }

  &__pipeline-track {
    position: relative;
    flex: 1;
    height: 1px;
    background-color: $color-border-subtle;
    overflow: hidden;
  }

  &__pipeline-pulse {
    position: absolute;
    top: -1px;
    left: -30%;
    width: 30%;
    height: 3px;
    background: linear-gradient(90deg, transparent, $color-status-online, transparent);
    animation: pipeline-flow 2.8s ease-in-out infinite;

    &--delayed {
      animation-delay: 1.4s;
    }
  }

  @keyframes pipeline-flow {
    0% {
      left: -30%;
    }
    100% {
      left: 110%;
    }
  }

  &__body {
    display: flex;
    flex-direction: column;
    gap: $space-3;
    padding: $space-5;
  }

  &__heading {
    display: flex;
    flex-direction: column;
    gap: $space-1;
  }

  &__title {
    font-family: $font-display;
    font-size: $font-size-lg;
    font-weight: 600;
    color: $color-text-primary;
    line-height: 1.25;
  }

  &__client {
    font-family: $font-mono;
    font-size: $font-size-2xs;
    color: $color-accent-primary;
  }

  &__description {
    font-size: $font-size-sm;
    color: $color-text-secondary;
    line-height: 1.55;

    &--overlay {
      font-size: $font-size-xs;
      color: $color-text-primary;
      opacity: 0.9;
    }
  }

  &__highlights {
    display: flex;
    flex-direction: column;
    gap: $space-2;
    padding-top: $space-1;
  }

  &__highlight-item {
    display: flex;
    align-items: flex-start;
    gap: $space-2;
    font-size: $font-size-xs;
    color: $color-text-secondary;
    line-height: 1.5;
  }

  &__highlight-bullet {
    color: $color-accent-warm;
    font-size: 0.45rem;
    margin-top: 0.4rem;
    flex-shrink: 0;
  }

  &__highlight-text {
    flex: 1;
  }

  &__footer {
    display: flex;
    flex-direction: column;
    gap: $space-3;
    padding: $space-4 $space-5 $space-5;
    border-top: 1px solid $color-border-subtle;
  }

  &__stacks {
    display: flex;
    flex-wrap: wrap;
    gap: $space-1;
    padding-top: $space-1;
  }

  &__action {
    display: inline-flex;
    align-items: center;
    gap: $space-1;
    align-self: flex-start;
    font-family: $font-mono;
    font-size: $font-size-xs;
    font-weight: 500;
    color: $color-accent-primary;
    transition: opacity $transition-fast;

    &--overlay {
      padding: $space-1 $space-2-5;
      border-radius: $radius-full;
      background-color: $color-banner-tag-bg;
      border: 1px solid $color-border-subtle;
    }
  }

  &__action:hover {
    opacity: 0.85;
    text-decoration: underline;
  }
}

@media (prefers-reduced-motion: reduce) {
  .project-card {
    transition: none;

    &:hover {
      transform: none;
    }

    &__bg-image {
      transition: none;
    }

    &:hover &__bg-image {
      transform: none;
    }
  }
}
</style>

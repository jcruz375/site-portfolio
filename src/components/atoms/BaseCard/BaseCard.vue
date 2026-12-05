<script setup lang="ts">
import { computed } from 'vue';
import type { IBaseCardProps } from './props';

const props = withDefaults(defineProps<IBaseCardProps>(), {
  variant: 'surface',
  padding: 'md',
  isHoverable: false,
  tag: 'div',
});

const cardClasses = computed<string>(() => {
  const classes: string[] = [
    'base-card',
    `base-card--${props.variant}`,
    `base-card--padding-${props.padding}`,
  ];
  if (props.isHoverable) {
    classes.push('base-card--hoverable');
  }
  return classes.join(' ');
});
</script>

<template>
  <component :is="props.tag" :class="cardClasses">
    <slot />
  </component>
</template>

<style scoped lang="scss">
.base-card {
  border-radius: $radius-xl;
  border: 1px solid $color-border-subtle;
  transition: background-color $transition-fast;

  &--surface {
    background-color: $color-bg-surface;
  }

  &--canvas {
    background-color: $color-bg-canvas;
  }

  &--hoverable:hover {
    background-color: $color-bg-surface-hover-soft;
  }

  &--padding-sm {
    padding: $space-4;
  }

  &--padding-md {
    padding: $space-5;
  }

  &--padding-lg {
    padding: $space-6;
  }
}

@media (min-width: $breakpoint-sm) {
  .base-card {
    &--padding-lg {
      padding: $space-7;
    }
  }
}
</style>

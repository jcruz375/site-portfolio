<script setup lang="ts">
import { computed, ref } from 'vue';
import { MOTION_QUERIES } from '@/composables';
import type { IBaseCardProps } from './props';

const props = withDefaults(defineProps<IBaseCardProps>(), {
  variant: 'surface',
  padding: 'md',
  isHoverable: false,
  hasSpotlight: true,
  hasTilt: false,
  tag: 'div',
});

const cardRef = ref<HTMLElement | null>(null);
const mouseX = ref<number>(-999);
const mouseY = ref<number>(-999);
const isHovered = ref<boolean>(false);
const tiltX = ref<number>(0);
const tiltY = ref<number>(0);

const canAnimatePointer = (): boolean => {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia(MOTION_QUERIES.REDUCED_MOTION).matches) return false;
  return window.matchMedia('(pointer: fine)').matches;
};

const isTiltEnabled = computed<boolean>(() => props.hasTilt || props.isHoverable);

const handleMouseMove = (event: MouseEvent): void => {
  if (!props.hasSpotlight && !isTiltEnabled.value) return;
  if (!canAnimatePointer()) return;

  const el = cardRef.value;
  if (!el) return;

  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  mouseX.value = x;
  mouseY.value = y;
  isHovered.value = true;

  if (isTiltEnabled.value) {
    const normX = (x / rect.width - 0.5) * 2;
    const normY = (y / rect.height - 0.5) * 2;
    const maxDeg = 3.5;
    tiltX.value = Number((-normY * maxDeg).toFixed(2));
    tiltY.value = Number((normX * maxDeg).toFixed(2));
  }
};

const handleMouseLeave = (): void => {
  isHovered.value = false;
  tiltX.value = 0;
  tiltY.value = 0;
};

const cardStyle = computed<Record<string, string>>(() => {
  const style: Record<string, string> = {};
  if (props.hasSpotlight) {
    style['--mouse-x'] = `${mouseX.value}px`;
    style['--mouse-y'] = `${mouseY.value}px`;
    style['--spotlight-opacity'] = isHovered.value ? '1' : '0';
  }
  if (isTiltEnabled.value && (tiltX.value !== 0 || tiltY.value !== 0)) {
    style.transform = `perspective(900px) rotateX(${tiltX.value}deg) rotateY(${tiltY.value}deg)`;
  }
  return style;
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
  if (props.hasSpotlight) {
    classes.push('base-card--spotlight');
  }
  if (isTiltEnabled.value) {
    classes.push('base-card--tilt');
  }
  return classes.join(' ');
});
</script>

<template>
  <component
    :is="props.tag"
    ref="cardRef"
    :class="cardClasses"
    :style="cardStyle"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
  >
    <slot />
  </component>
</template>

<style scoped lang="scss">
.base-card {
  position: relative;
  border-radius: $radius-xl;
  border: 1px solid $color-border-subtle;
  transition:
    background-color $transition-fast,
    border-color $transition-fast,
    transform 220ms cubic-bezier(0.22, 1, 0.36, 1);

  &--spotlight {
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      inset: 0;
      pointer-events: none;
      opacity: var(--spotlight-opacity, 0);
      transition: opacity 240ms ease;
      background: radial-gradient(
        420px circle at var(--mouse-x, -999px) var(--mouse-y, -999px),
        rgba(250, 250, 250, 0.055),
        transparent 65%
      );
      z-index: 0;
    }

    > :deep(*) {
      position: relative;
      z-index: 1;
    }
  }

  &--tilt {
    will-change: transform;
  }

  &--surface {
    background-color: $color-bg-surface;
  }

  &--canvas {
    background-color: $color-bg-canvas;
  }

  &--hoverable:hover {
    background-color: $color-bg-surface-hover-soft;
    border-color: $color-border-hover;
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

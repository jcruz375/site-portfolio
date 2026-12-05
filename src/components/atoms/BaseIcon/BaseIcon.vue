<script setup lang="ts">
import { computed } from 'vue';
import { ICON_SHAPES, type IIconPath } from './constants';
import type { IBaseIconProps } from './props';

const props = withDefaults(defineProps<IBaseIconProps>(), {
  size: 'sm',
  tone: 'inherit',
});

const iconClasses = computed<string>(
  () => `base-icon base-icon--${props.size} base-icon--${props.tone}`,
);

const paths = computed<IIconPath[]>(() =>
  ICON_SHAPES[props.name].filter((shape: IIconPath) => shape.tag === 'path'),
);

const circles = computed<IIconPath[]>(() =>
  ICON_SHAPES[props.name].filter((shape: IIconPath) => shape.tag === 'circle'),
);

const lines = computed<IIconPath[]>(() =>
  ICON_SHAPES[props.name].filter((shape: IIconPath) => shape.tag === 'line'),
);

const rects = computed<IIconPath[]>(() =>
  ICON_SHAPES[props.name].filter((shape: IIconPath) => shape.tag === 'rect'),
);
</script>

<template>
  <svg
    :class="iconClasses"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path v-for="(item, index) in paths" :key="index" :d="item.d" />
    <circle v-for="(item, index) in circles" :key="index" :cx="item.cx" :cy="item.cy" :r="item.r" />
    <line
      v-for="(item, index) in lines"
      :key="index"
      :x1="item.x1"
      :y1="item.y1"
      :x2="item.x2"
      :y2="item.y2"
    />
    <rect
      v-for="(item, index) in rects"
      :key="index"
      :x="item.rect?.x"
      :y="item.rect?.y"
      :width="item.rect?.width"
      :height="item.rect?.height"
      :rx="item.rect?.rx"
      :ry="item.rect?.ry"
    />
  </svg>
</template>

<style scoped lang="scss">
.base-icon {
  display: inline-block;
  flex-shrink: 0;

  &--sm {
    width: 0.875rem;
    height: 0.875rem;
  }

  &--md {
    width: 1rem;
    height: 1rem;
  }

  &--muted {
    color: $color-text-muted;
  }

  &--accent {
    color: $color-accent-primary;
  }

  &--success {
    color: $color-status-online;
  }

  &--inherit {
    color: currentColor;
  }
}
</style>

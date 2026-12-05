<script setup lang="ts">
import { computed, ref } from 'vue';
import { useCustomCursor } from '@/composables';

const cursorEl = ref<HTMLElement | null>(null);
const { isCursorEnabled, isCursorVisible, hasCursorLabel, cursorLabel } =
  useCustomCursor(cursorEl);

const cursorClass = computed<string>(() => {
  const classes: string[] = ['base-custom-cursor'];
  if (isCursorEnabled.value && isCursorVisible.value && hasCursorLabel.value) {
    classes.push('base-custom-cursor--visible');
  }
  return classes.join(' ');
});
</script>

<template>
  <div ref="cursorEl" :class="cursorClass" aria-hidden="true">
    <span class="base-custom-cursor__label">{{ cursorLabel }}</span>
  </div>
</template>

<style scoped lang="scss">
.base-custom-cursor {
  position: fixed;
  top: 0;
  left: 0;
  z-index: $z-cursor;
  pointer-events: none;
  opacity: 0;
  margin-left: $space-4;
  margin-top: $space-4;
  padding: $space-1 $space-2-5;
  border-radius: $radius-full;
  background-color: $color-cursor-bg;
  border: 1px solid $color-accent-primary-border;
  transition: opacity $transition-fast;
  will-change: transform, opacity;

  &--visible {
    opacity: 1;
  }

  &__label {
    font-family: $font-mono;
    font-size: $font-size-2xs;
    font-weight: 500;
    color: $color-accent-primary;
    letter-spacing: 0.04em;
    white-space: nowrap;
  }
}

@media (prefers-reduced-motion: reduce), (pointer: coarse) {
  .base-custom-cursor {
    display: none;
  }
}
</style>

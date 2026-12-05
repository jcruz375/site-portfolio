<script setup lang="ts">
import { computed } from 'vue';
import type { IBaseBadgeProps } from './props';

const props = withDefaults(defineProps<IBaseBadgeProps>(), {
  variant: 'default',
});

const badgeClasses = computed<string>(() => `base-badge base-badge--${props.variant}`);
</script>

<template>
  <span :class="badgeClasses">{{ props.label }}</span>
</template>

<style scoped lang="scss">
.base-badge {
  display: inline-flex;
  align-items: center;
  font-family: $font-mono;
  line-height: 1.25;
  border: 1px solid $color-border-subtle;
  background-color: $color-bg-canvas;
  color: $color-text-secondary;

  &--default {
    font-size: $font-size-2xs;
    padding: $space-1 $space-2-5;
    border-radius: $radius-sm;
  }

  &--accent {
    font-size: $font-size-xs;
    padding: $space-1 $space-2-5;
    border-radius: $radius-sm;
    color: $color-text-primary;
  }

  &--pill {
    font-size: $font-size-2xs;
    padding: 0.125rem $space-2-5;
    border-radius: $radius-full;
  }

  &--pill-accent {
    font-size: $font-size-2xs;
    padding: 0.125rem $space-2-5;
    border-radius: $radius-full;
    background-color: $color-accent-primary-soft;
    color: $color-accent-primary;
    border-color: $color-accent-primary-border;
  }
}
</style>

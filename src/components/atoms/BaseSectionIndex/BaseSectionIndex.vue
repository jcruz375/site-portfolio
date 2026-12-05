<script setup lang="ts">
import type { IBaseSectionIndexProps } from './props';

const props = defineProps<IBaseSectionIndexProps>();
</script>

<template>
  <span class="base-section-index" data-parallax-index aria-hidden="true">
    {{ props.index }}
  </span>
</template>

<style scoped lang="scss">
.base-section-index {
  font-family: $font-mono;
  font-size: $font-size-xs;
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0.08em;
  color: $color-text-muted;
  border: 1px solid $color-border-subtle;
  border-radius: $radius-sm;
  padding: $space-1 $space-2;
  user-select: none;
  pointer-events: none;
}
</style>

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
  font-size: $font-size-editorial;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.04em;
  color: $color-editorial-index;
  user-select: none;
  pointer-events: none;
  will-change: transform;
}
</style>

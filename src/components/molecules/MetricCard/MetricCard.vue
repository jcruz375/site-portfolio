<script setup lang="ts">
import { BaseCard } from '@/components/atoms';
import type { IMetricCardProps } from './props';

const props = defineProps<IMetricCardProps>();
</script>

<template>
  <BaseCard variant="canvas" padding="sm" class="metric-card">
    <span class="metric-card__value">{{ props.metric.value }}</span>
    <span class="metric-card__label">{{ props.metric.label }}</span>
  </BaseCard>
</template>

<style scoped lang="scss">
.metric-card {
  display: flex;
  flex-direction: column;
  gap: $space-1;

  &__value {
    font-family: $font-mono;
    font-size: $font-size-lg;
    font-weight: 600;
    color: $color-accent-primary;
  }

  &__label {
    font-size: $font-size-xs;
    color: $color-text-secondary;
    line-height: 1.5;
  }
}

@media (min-width: $breakpoint-sm) {
  .metric-card {
    &__value {
      font-size: $font-size-xl;
    }
  }
}
</style>

<script setup lang="ts">
import { BaseBadge, BaseCard } from '@/components/atoms';
import type { IStackGroupCardProps } from './props';

const props = defineProps<IStackGroupCardProps>();
</script>

<template>
  <BaseCard padding="md" class="stack-group-card">
    <h3 class="stack-group-card__title">{{ props.group.title }}</h3>
    <div class="stack-group-card__items">
      <BaseBadge v-for="item in props.group.items" :key="item" :label="item" variant="accent" />
    </div>
  </BaseCard>
</template>

<style scoped lang="scss">
.stack-group-card {
  display: flex;
  flex-direction: column;
  gap: $space-3;

  &__title {
    font-family: $font-mono;
    font-size: $font-size-xs;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: $color-text-muted;
  }

  &__items {
    display: flex;
    flex-wrap: wrap;
    gap: $space-2;
  }
}
</style>

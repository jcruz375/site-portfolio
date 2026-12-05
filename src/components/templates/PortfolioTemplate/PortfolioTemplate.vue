<script setup lang="ts">
import { ref } from 'vue';

const rootEl = ref<HTMLElement | null>(null);

defineExpose({
  rootEl,
});
</script>

<template>
  <div ref="rootEl" class="portfolio-template">
    <slot name="overlay" />
    <div class="portfolio-template__container">
      <slot name="sidebar" />
      <main class="portfolio-template__main">
        <slot />
      </main>
    </div>
  </div>
</template>

<style scoped lang="scss">
.portfolio-template {
  min-height: 100vh;
  background-color: $color-bg-canvas;
  color: $color-text-primary;

  &__container {
    width: 100%;
    max-width: $container-max-width;
    margin-inline: auto;
    padding: $space-6 $space-4;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: $space-8;
  }

  &__main {
    display: flex;
    flex-direction: column;
    gap: $space-10;
    min-width: 0;
  }
}

@media (min-width: $breakpoint-sm) {
  .portfolio-template {
    &__container {
      padding-inline: $space-6;
    }
  }
}

@media (min-width: $breakpoint-lg) {
  .portfolio-template {
    &__container {
      padding-block: $space-10;
      grid-template-columns: $sidebar-width minmax(0, 1fr);
    }
  }
}
</style>

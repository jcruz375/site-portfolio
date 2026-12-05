<script setup lang="ts"></script>

<template>
  <div class="base-scroll-progress" aria-hidden="true">
    <div class="base-scroll-progress__bar" data-parallax-progress />
  </div>
</template>

<style scoped lang="scss">
.base-scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  z-index: $z-progress;
  pointer-events: none;
  background-color: transparent;

  &__bar {
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, $color-accent-primary, $color-accent-warm);
    transform: scaleX(0);
    transform-origin: left center;
    will-change: transform;
  }
}

@media (prefers-reduced-motion: reduce) {
  .base-scroll-progress {
    display: none;
  }
}
</style>

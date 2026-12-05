<script setup lang="ts">
import { useMeta } from 'quasar';

useMeta({
  title: '404 — Página não encontrada | João Cruz',
  meta: {
    robots: { name: 'robots', content: 'noindex, nofollow' },
  },
});
</script>

<template>
  <main class="error-not-found">
    <div class="error-not-found__card">
      <span class="error-not-found__code">404</span>
      <h1 class="error-not-found__title">Página não encontrada</h1>
      <p class="error-not-found__description">
        O endereço acessado não existe ou foi movido.
      </p>
      <router-link to="/" class="error-not-found__cta">Voltar ao portfólio</router-link>
    </div>
  </main>
</template>

<style scoped lang="scss">
.error-not-found {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: $space-6;
  background-color: $color-bg-canvas;
  color: $color-text-primary;

  &__card {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: $space-3;
    max-width: 28rem;
    padding: $space-8;
    border-radius: $radius-xl;
    background-color: $color-bg-surface;
    border: 1px solid $color-border-subtle;
  }

  &__code {
    font-family: $font-mono;
    font-size: $font-size-3xl;
    font-weight: 700;
    color: $color-accent-primary;
  }

  &__title {
    font-family: $font-display;
    font-size: $font-size-xl;
    font-weight: 600;
    color: $color-text-primary;
  }

  &__description {
    font-size: $font-size-sm;
    color: $color-text-secondary;
  }

  &__cta {
    margin-top: $space-2;
    padding: $space-2-5 $space-5;
    border-radius: $radius-full;
    border: 1px solid $color-border-subtle;
    font-family: $font-mono;
    font-size: $font-size-xs;
    color: $color-accent-primary;
    transition: border-color $transition-fast;

    &:hover {
      border-color: $color-accent-primary;
    }
  }
}
</style>

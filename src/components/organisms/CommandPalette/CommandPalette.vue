<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { MOTION_QUERIES } from '@/composables';
import { usePortfolioStore } from '@/stores/portfolio';
import {
  LOCALES,
  PORTFOLIO_LINKS,
  SECTION_IDS,
  STACK_FILTERS,
} from '@/stores/portfolio/constants';
import type { TSectionId, TStackFilterKey } from '@/stores/portfolio/props';
import type { ICommandPaletteEmits, ICommandPaletteProps } from './props';

const props = defineProps<ICommandPaletteProps>();
const emit = defineEmits<ICommandPaletteEmits>();

const portfolioStore = usePortfolioStore();

const query = ref<string>('');
const activeIndex = ref<number>(0);
const terminalLines = ref<string[]>([]);
const inputRef = ref<HTMLInputElement | null>(null);

interface ICommandAction {
  id: string;
  label: string;
  hint: string;
  keywords: string;
  run: () => void | Promise<void>;
}

const isPt = computed<boolean>(() => props.locale === LOCALES.PT_BR);

const closePalette = (): void => {
  emit('update:modelValue', false);
};

const scrollToSection = (sectionId: TSectionId): void => {
  closePalette();
  const target = document.getElementById(sectionId);
  if (!target) return;
  const isReduced = window.matchMedia(MOTION_QUERIES.REDUCED_MOTION).matches;
  target.scrollIntoView({ behavior: isReduced ? 'auto' : 'smooth', block: 'start' });
  window.history.replaceState(null, '', `#${sectionId}`);
};

const applyFilter = (filterKey: TStackFilterKey): void => {
  portfolioStore.SET_ACTIVE_FILTER(filterKey);
  closePalette();
};

const actions = computed<ICommandAction[]>(() => [
  {
    id: 'nav-hero',
    label: isPt.value ? 'Ir para Visão Geral' : 'Go to Overview',
    hint: '#hero',
    keywords: 'hero overview inicio topo',
    run: () => scrollToSection(SECTION_IDS.HERO),
  },
  {
    id: 'nav-projects',
    label: isPt.value ? 'Ir para Projetos' : 'Go to Projects',
    hint: '#projects',
    keywords: 'projects projetos work',
    run: () => scrollToSection(SECTION_IDS.PROJECTS),
  },
  {
    id: 'nav-experience',
    label: isPt.value ? 'Ir para Experiência' : 'Go to Experience',
    hint: '#experience',
    keywords: 'experience experiencia carreira',
    run: () => scrollToSection(SECTION_IDS.EXPERIENCE),
  },
  {
    id: 'nav-stack',
    label: isPt.value ? 'Ir para Stack & Ferramentas' : 'Go to Stack & Tools',
    hint: '#stack',
    keywords: 'stack tools ferramentas',
    run: () => scrollToSection(SECTION_IDS.STACK),
  },
  {
    id: 'nav-education',
    label: isPt.value ? 'Ir para Formação' : 'Go to Education',
    hint: '#education',
    keywords: 'education formacao idiomas',
    run: () => scrollToSection(SECTION_IDS.EDUCATION),
  },
  {
    id: 'filter-all',
    label: isPt.value ? 'Filtrar: Todos os projetos' : 'Filter: All projects',
    hint: 'filter:all',
    keywords: 'filter all todos limpar',
    run: () => applyFilter(STACK_FILTERS.ALL),
  },
  {
    id: 'filter-vue',
    label: isPt.value ? 'Filtrar: Vue / Quasar' : 'Filter: Vue / Quasar',
    hint: 'filter:vue',
    keywords: 'filter vue quasar',
    run: () => applyFilter(STACK_FILTERS.VUE),
  },
  {
    id: 'filter-react',
    label: isPt.value ? 'Filtrar: React / Next.js' : 'Filter: React / Next.js',
    hint: 'filter:react',
    keywords: 'filter react next',
    run: () => applyFilter(STACK_FILTERS.REACT),
  },
  {
    id: 'filter-laravel',
    label: isPt.value ? 'Filtrar: Laravel / PHP' : 'Filter: Laravel / PHP',
    hint: 'filter:laravel',
    keywords: 'filter laravel php',
    run: () => applyFilter(STACK_FILTERS.LARAVEL),
  },
  {
    id: 'filter-node',
    label: isPt.value ? 'Filtrar: Node / AI' : 'Filter: Node / AI',
    hint: 'filter:node',
    keywords: 'filter node ai rag',
    run: () => applyFilter(STACK_FILTERS.NODE),
  },
  {
    id: 'locale-toggle',
    label: isPt.value ? 'Trocar idioma para English (EN-US)' : 'Switch language to Português (PT-BR)',
    hint: isPt.value ? 'EN-US' : 'PT-BR',
    keywords: 'language idioma en pt english portugues',
    run: () => {
      emit('change-locale', isPt.value ? LOCALES.EN_US : LOCALES.PT_BR);
      closePalette();
    },
  },
  {
    id: 'copy-email',
    label: isPt.value ? 'Copiar e-mail de contato' : 'Copy contact email',
    hint: PORTFOLIO_LINKS.EMAIL,
    keywords: 'email copy contato contact',
    run: async () => {
      await portfolioStore.COPY_EMAIL();
      terminalLines.value.push(`✓ Copied: ${PORTFOLIO_LINKS.EMAIL}`);
    },
  },
  {
    id: 'open-github',
    label: 'GitHub',
    hint: 'external',
    keywords: 'github code repo',
    run: () => {
      window.open(PORTFOLIO_LINKS.GITHUB_URL, '_blank', 'noopener,noreferrer');
      closePalette();
    },
  },
  {
    id: 'open-linkedin',
    label: 'LinkedIn',
    hint: 'external',
    keywords: 'linkedin profile',
    run: () => {
      window.open(PORTFOLIO_LINKS.LINKEDIN_URL, '_blank', 'noopener,noreferrer');
      closePalette();
    },
  },
]);

const filteredActions = computed<ICommandAction[]>(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return actions.value;
  return actions.value.filter(
    (item) =>
      item.label.toLowerCase().includes(q) ||
      item.hint.toLowerCase().includes(q) ||
      item.keywords.toLowerCase().includes(q),
  );
});

const TERMINAL_COMMANDS = new Set(['help', 'whoami', 'stack', 'projects', 'contact', 'clear']);

const runTerminalCommand = (rawCmd: string): boolean => {
  const cmd = rawCmd.trim().toLowerCase();
  if (!TERMINAL_COMMANDS.has(cmd)) return false;

  if (cmd === 'clear') {
    terminalLines.value = [];
    query.value = '';
    return true;
  }

  terminalLines.value.push(`$ ${cmd}`);
  if (cmd === 'help') {
    terminalLines.value.push('commands: whoami | stack | projects | contact | clear');
  } else if (cmd === 'whoami') {
    terminalLines.value.push('João Cruz — Full-Stack Developer (Vue, Quasar, React, Laravel, Node, AI/RAG) @ São Paulo, BR');
  } else if (cmd === 'stack') {
    terminalLines.value.push('Frontend: Vue 3, Quasar, React, Next.js, TS | Backend: Laravel, Node.js, PostgreSQL, Redis, Docker | AI: RAG, LLMs');
  } else if (cmd === 'projects') {
    terminalLines.value.push('Tip: type "filter:vue", "filter:react", "filter:laravel", or "filter:node" to filter.');
  } else if (cmd === 'contact') {
    terminalLines.value.push(`email: ${PORTFOLIO_LINKS.EMAIL} | github: ${PORTFOLIO_LINKS.GITHUB_URL}`);
  }

  query.value = '';
  return true;
};

const handleInputKeydown = (event: KeyboardEvent): void => {
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    if (filteredActions.value.length > 0) {
      activeIndex.value = (activeIndex.value + 1) % filteredActions.value.length;
    }
    return;
  }
  if (event.key === 'ArrowUp') {
    event.preventDefault();
    if (filteredActions.value.length > 0) {
      activeIndex.value =
        (activeIndex.value - 1 + filteredActions.value.length) % filteredActions.value.length;
    }
    return;
  }
  if (event.key === 'Enter') {
    event.preventDefault();
    if (runTerminalCommand(query.value)) {
      return;
    }
    const selected = filteredActions.value[activeIndex.value];
    if (selected) {
      void selected.run();
    }
  }
};

const handleGlobalKeydown = (event: KeyboardEvent): void => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    emit('update:modelValue', !props.modelValue);
    return;
  }
  if (event.key === 'Escape' && props.modelValue) {
    event.preventDefault();
    closePalette();
  }
};

watch(
  () => props.modelValue,
  async (isOpen) => {
    if (isOpen) {
      activeIndex.value = 0;
      await nextTick();
      inputRef.value?.focus();
    } else {
      query.value = '';
    }
  },
);

watch(query, () => {
  activeIndex.value = 0;
});

onMounted(() => {
  window.addEventListener('keydown', handleGlobalKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleGlobalKeydown);
});
</script>

<template>
  <Teleport to="body">
    <button
      v-if="!props.modelValue"
      type="button"
      class="command-palette__fab"
      :aria-label="isPt ? 'Abrir terminal e atalhos (Ctrl+K)' : 'Open terminal and shortcuts (Ctrl+K)'"
      @click="emit('update:modelValue', true)"
    >
      <span class="command-palette__fab-dot" aria-hidden="true" />
      <span class="command-palette__fab-label">
        {{ isPt ? 'Terminal / Atalhos' : 'Terminal / Shortcuts' }}
      </span>
      <span class="command-palette__fab-keys">
        <kbd class="command-palette__fab-kbd">Ctrl</kbd>
        <span class="command-palette__fab-plus">+</span>
        <kbd class="command-palette__fab-kbd">K</kbd>
      </span>
    </button>

    <Transition name="cmd-fade">
      <div
        v-if="props.modelValue"
        class="command-palette__backdrop"
        role="dialog"
        aria-modal="true"
        :aria-label="isPt ? 'Paleta de comandos' : 'Command palette'"
        @click.self="closePalette"
      >
        <div class="command-palette__dialog">
          <div class="command-palette__input-wrap">
            <span class="command-palette__prompt">&gt;_</span>
            <input
              ref="inputRef"
              v-model="query"
              type="text"
              class="command-palette__input"
              :placeholder="
                isPt
                  ? 'Digite um comando (help, whoami, stack) ou busque...'
                  : 'Type a command (help, whoami, stack) or search...'
              "
              @keydown="handleInputKeydown"
            />
            <button type="button" class="command-palette__esc" @click="closePalette">ESC</button>
          </div>

          <div v-if="terminalLines.length > 0" class="command-palette__terminal">
            <p v-for="(line, idx) in terminalLines" :key="idx" class="command-palette__terminal-line">
              {{ line }}
            </p>
          </div>

          <ul class="command-palette__list" role="listbox">
            <li
              v-for="(action, idx) in filteredActions"
              :key="action.id"
              role="option"
              :aria-selected="idx === activeIndex"
              :class="[
                'command-palette__item',
                idx === activeIndex ? 'command-palette__item--active' : '',
              ]"
              @mouseenter="activeIndex = idx"
              @click="action.run()"
            >
              <span class="command-palette__item-label">{{ action.label }}</span>
              <span class="command-palette__item-hint">{{ action.hint }}</span>
            </li>
            <li v-if="filteredActions.length === 0" class="command-palette__empty">
              {{
                isPt
                  ? 'Nenhum atalho encontrado. Pressione Enter se for um comando (help, whoami, stack, contact, clear).'
                  : 'No shortcut found. Press Enter for terminal commands (help, whoami, stack, contact, clear).'
              }}
            </li>
          </ul>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped lang="scss">
.command-palette {
  &__fab {
    position: fixed;
    right: $space-5;
    bottom: $space-5;
    z-index: 45;
    display: inline-flex;
    align-items: center;
    gap: $space-2;
    padding: $space-2 $space-3;
    background-color: $color-bg-surface;
    border: 1px solid $color-border-hover;
    border-radius: $radius-full;
    color: $color-text-primary;
    font-family: $font-mono;
    font-size: $font-size-xs;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
    cursor: pointer;
    transition:
      transform $transition-fast,
      border-color $transition-fast,
      box-shadow $transition-fast;

    &:hover {
      transform: translateY(-2px);
      border-color: $color-status-online-border;
      box-shadow: 0 12px 32px rgba(16, 185, 129, 0.14);
    }
  }

  &__fab-dot {
    width: 7px;
    height: 7px;
    border-radius: $radius-full;
    background-color: $color-status-online;
    box-shadow: 0 0 8px $color-status-online;
  }

  &__fab-label {
    color: $color-text-secondary;
  }

  &__fab-keys {
    display: inline-flex;
    align-items: center;
    gap: 3px;
  }

  &__fab-kbd {
    font-family: $font-mono;
    font-size: $font-size-2xs;
    color: $color-text-primary;
    background-color: $color-bg-canvas;
    border: 1px solid $color-border-subtle;
    border-radius: $radius-sm;
    padding: 1px 5px;
  }

  &__fab-plus {
    color: $color-text-muted;
    font-size: $font-size-2xs;
  }

  &__backdrop {
    position: fixed;
    inset: 0;
    z-index: 90;
    background-color: rgba(9, 9, 11, 0.72);
    backdrop-filter: blur(6px);
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: 12vh $space-4 $space-6;
  }

  &__dialog {
    width: 100%;
    max-width: 36rem;
    background-color: $color-bg-surface;
    border: 1px solid $color-border-hover;
    border-radius: $radius-xl;
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65);
    overflow: hidden;
  }

  &__input-wrap {
    display: flex;
    align-items: center;
    gap: $space-2-5;
    padding: $space-3 $space-4;
    border-bottom: 1px solid $color-border-subtle;
  }

  &__prompt {
    font-family: $font-mono;
    font-size: $font-size-sm;
    color: $color-status-online;
    font-weight: 600;
  }

  &__input {
    flex: 1;
    background: transparent;
    border: none;
    outline: none;
    color: $color-text-primary;
    font-family: $font-mono;
    font-size: $font-size-sm;

    &::placeholder {
      color: $color-text-muted;
    }
  }

  &__esc {
    font-family: $font-mono;
    font-size: $font-size-2xs;
    color: $color-text-muted;
    background-color: $color-bg-canvas;
    border: 1px solid $color-border-subtle;
    border-radius: $radius-sm;
    padding: 2px 6px;
    cursor: pointer;

    &:hover {
      color: $color-text-primary;
      border-color: $color-border-hover;
    }
  }

  &__terminal {
    padding: $space-2-5 $space-4;
    background-color: $color-bg-canvas;
    border-bottom: 1px solid $color-border-subtle;
    max-height: 9rem;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  &__terminal-line {
    margin: 0;
    font-family: $font-mono;
    font-size: $font-size-xs;
    color: $color-status-online;
    line-height: 1.5;
  }

  &__list {
    list-style: none;
    margin: 0;
    padding: $space-2;
    max-height: 19rem;
    overflow-y: auto;
  }

  &__item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: $space-3;
    padding: $space-2-5 $space-3;
    border-radius: $radius-md;
    cursor: pointer;
    transition: background-color $transition-fast;

    &--active {
      background-color: $color-accent-primary-soft;
    }
  }

  &__item-label {
    font-size: $font-size-sm;
    color: $color-text-primary;
  }

  &__item-hint {
    font-family: $font-mono;
    font-size: $font-size-xs;
    color: $color-text-muted;
  }

  &__empty {
    padding: $space-4 $space-3;
    font-family: $font-mono;
    font-size: $font-size-xs;
    color: $color-text-muted;
  }
}

.cmd-fade-enter-active,
.cmd-fade-leave-active {
  transition: opacity 160ms ease;
}

.cmd-fade-enter-from,
.cmd-fade-leave-to {
  opacity: 0;
}
</style>

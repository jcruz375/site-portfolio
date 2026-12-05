# Padrões de código

## CSS

- Usar metodologia **BEM** (`bloco__elemento--modificador`).

## Componentes

- Organizar componentes seguindo **Atomic Design** (atoms, molecules, organisms, templates, pages).

## TypeScript

- Tipagem forte em todo o código.
- `any` é **proibido**.
- Interfaces sempre com prefixo `I`. Ex.: `IUserName`, `IHomeProps`.
- As tipagens ficam em arquivos dentro do diretório do domínio, geralmente chamados `props.d.ts`. Esse arquivo exporta as interfaces usadas naquele domínio.

### Exemplo

```
src/
└── components/
    └── atoms/
        └── BaseButton/
            ├── BaseButton.vue
            └── props.d.ts
```

`src/components/atoms/BaseButton/props.d.ts`

```ts
export interface IBaseButtonProps {
  label: string;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

export interface IBaseButtonEmits {
  (e: 'click', event: MouseEvent): void;
}
```

`src/components/atoms/BaseButton/BaseButton.vue`

```vue
<script setup lang="ts">
import { computed } from 'vue';
import type { IBaseButtonProps, IBaseButtonEmits } from './props';

const props = withDefaults(defineProps<IBaseButtonProps>(), {
  variant: 'primary',
  disabled: false,
});

const emit = defineEmits<IBaseButtonEmits>();

const buttonClass = computed<string>(() => `base-button base-button--${props.variant}`);

const handleClick = (event: MouseEvent): void => {
  emit('click', event);
};
</script>

<template>
  <button :class="buttonClass" :disabled="props.disabled" @click="handleClick">
    <span class="base-button__label">{{ props.label }}</span>
  </button>
</template>
```

## Estrutura e nomenclatura

- Componentes em **PascalCase**, com prefixos: `Base*` para atoms reutilizáveis e `The*` para componentes únicos de layout (ex.: `TheHeader`).
- Composables em `src/composables/`, prefixo `use` (ex.: `useChatSession.ts`), com seu `props.d.ts` quando necessário.
- Cada domínio tem um **barrel file** `index.ts` centralizando os exports (ex.: `import { BaseButton } from '@/components/atoms'`).
- Usar sempre o alias `@/`; proibido import relativo longo (`../../../`).
- Constantes e enums em `constants.ts` dentro do domínio; sem strings mágicas.
- Testes ao lado do componente: `BaseButton.spec.ts`.

## Script dos componentes

- Sempre `<script setup lang="ts">`; Options API não é usada.
- Ordem fixa: imports → props/emits → stores/composables → refs → computeds → funções → watchers → lifecycle hooks.
- Handlers com prefixo `handle` (`handleClick`); booleanos com `is`/`has`/`can` (`isOpen`, `hasError`).
- Tipar explicitamente retornos de função e genéricos de `ref`/`computed`.
- Componentes são enxutos: apenas apresentação e delegação para stores.

## Stores (Pinia)

- Uma store por domínio em `src/stores/`, no formato setup store.
- **Lógica pesada fica nas stores**, nunca nos componentes.
- **Chamadas à API são feitas nas actions das stores**; as responses são guardadas em estados da store e consumidas pelos componentes (via `storeToRefs`). Componentes não chamam axios/fetch diretamente.
- **Tudo relativo às stores fica em SNAKE_CASE maiúsculo**: estados (`PROJECTS`, `SELECTED_PROJECT`, `IS_LOADING`), getters (`ACTIVE_PROJECTS`) e actions (`GET_ALL_PROJECTS`, `GET_PROJECT_BY_ID`).
- Tipagens da store no `props.d.ts` do domínio.

### Exemplo

`src/stores/projects/props.d.ts`

```ts
export interface IProject {
  id: number;
  name: string;
  active: boolean;
}
```

`src/stores/projects/index.ts`

```ts
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { api } from '@/boot/axios';
import type { IProject } from './props';

export const useProjectsStore = defineStore('projects', () => {
  const PROJECTS = ref<IProject[]>([]);
  const SELECTED_PROJECT = ref<IProject | null>(null);
  const IS_LOADING = ref<boolean>(false);

  const ACTIVE_PROJECTS = computed<IProject[]>(() =>
    PROJECTS.value.filter((project: IProject) => project.active),
  );

  const GET_ALL_PROJECTS = async (): Promise<void> => {
    IS_LOADING.value = true;
    try {
      const { data } = await api.get<IProject[]>('/projects');
      PROJECTS.value = data;
    } finally {
      IS_LOADING.value = false;
    }
  };

  const GET_PROJECT_BY_ID = async (id: number): Promise<void> => {
    const { data } = await api.get<IProject>(`/projects/${id}`);
    SELECTED_PROJECT.value = data;
  };

  return {
    PROJECTS,
    SELECTED_PROJECT,
    IS_LOADING,
    ACTIVE_PROJECTS,
    GET_ALL_PROJECTS,
    GET_PROJECT_BY_ID,
  };
});
```

Uso no componente:

```vue
<script setup lang="ts">
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useProjectsStore } from '@/stores/projects';

const projectsStore = useProjectsStore();
const { ACTIVE_PROJECTS, IS_LOADING } = storeToRefs(projectsStore);

onMounted(async (): Promise<void> => {
  await projectsStore.GET_ALL_PROJECTS();
});
</script>

<template>
  <ul class="project-list">
    <li v-for="project in ACTIVE_PROJECTS" :key="project.id" class="project-list__item">
      {{ project.name }}
    </li>
  </ul>
</template>
```

## CSS (detalhes)

- `<style scoped lang="scss">`; o bloco BEM tem o nome do componente em kebab-case (`BaseButton` → `.base-button`).
- Cores, espaçamentos e demais tokens em `src/css/quasar.variables.scss`; sem valores hardcoded.
- Aninhamento SCSS apenas para `&__elemento` e `&--modificador`.

## Qualidade

- Commits no padrão **Conventional Commits** (`feat:`, `fix:`, `refactor:`, ...).
- ESLint com `@typescript-eslint/no-explicit-any: error`.

## Templates (Vue)

- **Nunca** usar lógica/expressões JavaScript no template.
- Cálculos ou transformações devem ficar em uma `ref` ou `computed` (conforme o caso) no script, e o template apenas a referencia.

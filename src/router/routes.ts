import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/pages/IndexPage.vue'),
    meta: { lang: 'pt-BR' },
  },
  {
    path: '/pt',
    component: () => import('@/pages/IndexPage.vue'),
    meta: { lang: 'pt-BR' },
  },
  {
    path: '/en',
    component: () => import('@/pages/IndexPage.vue'),
    meta: { lang: 'en-US' },
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue'),
  },
];

export default routes;

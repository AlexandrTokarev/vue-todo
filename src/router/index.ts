import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/TodoListView.vue'),
    },
    {
      path: '/todo/:id',
      name: 'todo-details',
      component: () => import('../views/TodoView.vue'),
    },
  ],
});

export default router;

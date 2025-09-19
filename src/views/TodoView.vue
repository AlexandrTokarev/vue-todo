<script setup lang="ts">
import { useRoute } from 'vue-router';
import { computed } from 'vue';
import { useTodoStore } from '@/stores/todoStore';
import TodoStatus from '@/components/TodoStatus/TodoStatus.vue';
import UIButton from '@/components/UIButton/UIButton.vue';
import { formatDate } from '@/utils/formatDate';

const route = useRoute();
const store = useTodoStore();

const todoId = route.params.id as string;

const todo = computed(() => store.getTodoById(todoId));
</script>

<template>
  <div class="todo-detail">
    <UIButton as="link" to="/">На главную</UIButton>

    <template v-if="todo">
      <h1>{{ todo.title }}</h1>
      <p><strong>Статус:</strong> <TodoStatus :status="todo.status" /></p>
      <p><strong>Описание:</strong> {{ todo.description }}</p>
      <p><strong>Исполнитель:</strong> {{ todo.assignee || 'Не назначен' }}</p>
      <p><strong>Создана:</strong> {{ formatDate(todo.createdAt) }}</p>
      <p v-if="todo.completedAt"><strong>Завершена:</strong> {{ formatDate(todo.completedAt) }}</p>
    </template>
    <template v-else>
      <h2>Задача не найдена</h2>
      <p>Возможно, она была удалена или вы перешли по неверной ссылке.</p>
    </template>
  </div>
</template>

<style scoped>
.todo-detail {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}
</style>

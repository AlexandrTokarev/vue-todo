<script setup lang="ts">
import { type ITodo } from '@/types/todo';
import Button from '../UIButton/UIButton.vue';
import TodoStatus from '../TodoStatus/TodoStatus.vue';

const { todo } = defineProps<{
  todo: ITodo;
}>();

const emit = defineEmits<{
  (event: 'delete', id: string): void;
}>();

function handleClickDelete() {
  emit('delete', todo.id);
}
</script>

<template>
  <div class="todo-item">
    <h2>{{ todo.title }}</h2>
    <p>Статус: <TodoStatus :status="todo.status" /></p>
    <div class="todo-item__actions">
      <Button as="link" :to="{ name: 'todo-details', params: { id: todo.id } }">Подробнее</Button>
      <Button @click="handleClickDelete()" color="red">Удалить</Button>
    </div>
  </div>
</template>

<style scoped>
.todo-item {
  padding: 15px;
  border: 1px solid #ccc;
  border-radius: 8px;
}

.todo-item__actions {
  margin-top: 8px;
  display: flex;
  gap: 8px;
}
</style>

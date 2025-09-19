<template>
  <main class="main">
    <h1>Мой список задач</h1>
    <Button @click="handleClickAddTodo">Создать задачу</Button>
    <div class="list">
      <TodoItem v-for="todo in store.todos" :key="todo.id" :todo="todo" @delete="handleDeleteTodo" />
    </div>

    <Modal :is-open="isModalOpen" title="Новая задача" @close="isModalOpen = false">
      <AddTodoForm @submit="handleAddTask" />
    </Modal>
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useTodoStore } from '@/stores/todoStore';
import Button from '@/components/UIButton/UIButton.vue';
import Modal from '@/components/UIModal/UIModal.vue';
import AddTodoForm from '@/components/AddTodoForm/AddTodoForm.vue';
import TodoItem from '@/components/TodoItem/TodoItem.vue';
import type { ITodo } from '@/types/todo';

const store = useTodoStore();

const isModalOpen = ref(false);

function handleDeleteTodo(id: string) {
  store.removeTodo(id);
}

function handleClickAddTodo() {
  isModalOpen.value = true;
}

function handleAddTask(data: Omit<ITodo, 'id' | 'createdAt' | 'completedAt' | 'status'>) {
  store.addTodo(data);
  isModalOpen.value = false;
}
</script>

<style scoped>
.main {
  padding: 20px;
}

.list {
  margin-top: 20px;
  display: grid;
  gap: 15px;
}
</style>

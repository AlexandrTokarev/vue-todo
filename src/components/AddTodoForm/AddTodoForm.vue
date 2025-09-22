<script setup lang="ts">
import { ref } from 'vue';
import Button from '../UIButton/UIButton.vue';
import type { NewTodo } from '@/types/todo';

const title = ref('');
const description = ref('');
const assignee = ref('');

const emit = defineEmits<{
  (e: 'submit', data: NewTodo): void;
}>();

const handleSubmit = () => {
  if (!title.value.trim()) {
    alert('Название задачи не может быть пустым!');
    return;
  }

  emit('submit', {
    title: title.value,
    description: description.value,
    assignee: assignee.value || null,
  });

  title.value = '';
  description.value = '';
  assignee.value = '';
};
</script>

<template>
  <form @submit.prevent="handleSubmit" class="add-todo-form">
    <div class="form-group">
      <label for="title">Название задачи *</label>
      <input id="title" v-model="title" type="text" placeholder="Например, изучить Vue Teleport" />
    </div>
    <div class="form-group">
      <label for="description">Описание</label>
      <textarea id="description" v-model="description" rows="4" placeholder="Добавить описание..."></textarea>
    </div>
    <div class="form-group">
      <label for="assignee">Исполнитель</label>
      <input id="assignee" v-model="assignee" type="text" placeholder="Имя исполнителя" />
    </div>
    <div class="form-actions">
      <Button type="submit">Создать задачу</Button>
    </div>
  </form>
</template>

<style scoped>
.add-todo-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.form-group {
  display: flex;
  flex-direction: column;
}
.form-group label {
  margin-bottom: 0.5rem;
  font-weight: 500;
}
.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 1rem;
  resize: none;
}
.form-actions {
  margin-top: 1rem;
  display: flex;
  justify-content: flex-end;
}
</style>

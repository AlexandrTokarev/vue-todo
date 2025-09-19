<script lang="ts" setup>
import { TodoStatus } from '@/types/todo';

const { status } = defineProps<{
  status: TodoStatus;
}>();
</script>

<template>
  <div class="todo-status" :data-status="status">{{ status }}</div>
</template>

<style scoped>
.todo-status {
  display: inline-flex;
  padding: 2px 4px;
  border-radius: 4px;
  background-color: var(--todo-status-bg);
  color: var(--color-white);

  &[data-status='open'] {
    --todo-status-bg: var(--color-gray);
  }

  &[data-status='in-progress'] {
    --todo-status-bg: var(--color-yellow);
  }

  &[data-status='done'] {
    --todo-status-bg: var(--color-green);
  }
}
</style>

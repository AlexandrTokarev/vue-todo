import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { ITodo } from '@/types/todo';
import { TodoStatus } from '@/types/todo';
import { nanoid } from 'nanoid';

export const useTodoStore = defineStore('todo', () => {
  // === STATE ===
  const todos = ref<Array<ITodo>>([
    {
      id: nanoid(),
      title: 'Изучить основы Vue 3',
      description: 'Пройти туториал от наставника, понять Composition API и TypeScript.',
      createdAt: new Date(),
      completedAt: null,
      status: TodoStatus.IN_PROGRESS,
      assignee: 'Новичок',
    },
    {
      id: nanoid(),
      title: 'Создать TODO-приложение',
      description: 'Написать проект, следуя всем best practices.',
      createdAt: new Date(),
      completedAt: null,
      status: TodoStatus.OPEN,
      assignee: null,
    },
    {
      id: nanoid(),
      title: 'Освоить Git',
      description: 'Написать проект, следуя всем best practices.',
      createdAt: new Date(2025, 8, 1),
      completedAt: new Date(),
      status: TodoStatus.DONE,
      assignee: 'Иван Иванов',
    },
  ]);

  // === GETTERS ===
  const getTodoById = computed(() => {
    return (id: string) => todos.value.find((todo) => todo.id === id);
  });

  // === ACTIONS ===
  function addTodo(task: Omit<ITodo, 'id' | 'createdAt' | 'completedAt' | 'status'>) {
    const newTodo: ITodo = {
      id: nanoid(),
      ...task,
      createdAt: new Date(),
      completedAt: null,
      status: TodoStatus.OPEN,
    };

    todos.value.unshift(newTodo);
  }

  function updateTodoStatus(id: string, status: TodoStatus) {
    const todo = todos.value.find((t) => t.id === id);

    if (todo) {
      todo.status = status;
      if (status === TodoStatus.DONE) {
        todo.completedAt = new Date();
      } else {
        todo.completedAt = null;
      }
    }
  }

  function removeTodo(id: string) {
    todos.value = todos.value.filter((t) => t.id !== id);
  }

  return {
    todos,
    getTodoById,
    addTodo,
    updateTodoStatus,
    removeTodo,
  };
});

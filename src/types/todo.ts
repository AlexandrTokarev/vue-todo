export enum TodoStatus {
  OPEN = 'open',
  IN_PROGRESS = 'in-progress',
  DONE = 'done',
}

export interface Todo {
  id: string;
  title: string;
  description: string;
  createdAt: Date;
  completedAt: Date | null;
  status: TodoStatus;
  assignee: string | null;
}

export type NewTodo = Omit<Todo, 'id' | 'createdAt' | 'completedAt' | 'status'>;

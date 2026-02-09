export type Priority = 'low' | 'medium' | 'high';
export type TaskStatus = 'not-started' | 'in-progress' | 'completed';

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  priority: Priority;
  dueDate: string; // YYYY-MM-DD
  status: TaskStatus;
  isVital: boolean;
  createdAt: Date;
}


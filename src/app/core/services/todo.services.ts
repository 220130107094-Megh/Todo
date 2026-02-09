import { Injectable, signal, computed } from "@angular/core";
import { Todo, Priority, TaskStatus } from "../../models/todo.model";

@Injectable({ providedIn: 'root' })
export class TodoService {
  private _todos = signal<Todo[]>([]);

  // expose the signal so components can read with `todos()`
  readonly todos = this._todos;

  // Computed stats
  readonly totalTodos = computed(() => this._todos().length);
  readonly completedCount = computed(() => this._todos().filter(t => t.completed).length);
  readonly inProgressCount = computed(() => this._todos().filter(t => t.status === 'in-progress').length);
  readonly notStartedCount = computed(() => this._todos().filter(t => t.status === 'not-started').length);

  readonly completedPercentage = computed(() => {
    const total = this.totalTodos();
    return total === 0 ? 0 : Math.round((this.completedCount() / total) * 100);
  });

  readonly inProgressPercentage = computed(() => {
    const total = this.totalTodos();
    return total === 0 ? 0 : Math.round((this.inProgressCount() / total) * 100);
  });

  readonly notStartedPercentage = computed(() => {
    const total = this.totalTodos();
    return total === 0 ? 0 : Math.round((this.notStartedCount() / total) * 100);
  });

  constructor() {
    this.initializeFromStorage();
  }

  private initializeFromStorage() {
    if (typeof localStorage !== 'undefined') {
      const storedTodos = localStorage.getItem('todos_list');
      if (storedTodos) {
        try {
          const todos = JSON.parse(storedTodos);
          this._todos.set(todos);
        } catch (e) {
          console.error('Error loading todos from storage', e);
        }
      }
    }
  }

  private saveToStorage() {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('todos_list', JSON.stringify(this._todos()));
    }
  }

  getTodos() {
    return this._todos();
  }

  getTodaysTodos() {
    const today = new Date().toISOString().split('T')[0];
    return this._todos().filter(t => t.dueDate === today);
  }

  addTodo(title: string, priority: Priority = 'medium', dueDate: string) {
    const today = new Date().toISOString().split('T')[0];
    const finalDueDate = dueDate || today;

    const newTodo: Todo = {
      id: Date.now(),
      title,
      completed: false,
      priority,
      dueDate: finalDueDate,
      status: 'not-started',
      isVital: false,
      createdAt: new Date()
    };
    this._todos.update(list => [...list, newTodo]);
    this.saveToStorage();
  }

  updateStatus(id: number, status: TaskStatus) {
    this._todos.update(list =>
      list.map(t =>
        t.id === id
          ? { ...t, status, completed: status === 'completed' }
          : t
      )
    );
    this.saveToStorage();
  }

  toggleVital(id: number) {
    this._todos.update(list =>
      list.map(t =>
        t.id === id ? { ...t, isVital: !t.isVital } : t
      )
    );
    this.saveToStorage();
  }

  updatePriority(id: number, priority: Priority) {
    this._todos.update(list =>
      list.map(t => (t.id === id ? { ...t, priority } : t))
    );
    this.saveToStorage();
  }

  toggleTodo(id: number) {
    this._todos.update(list =>
      list.map(t =>
        t.id === id
          ? { ...t, completed: !t.completed, status: !t.completed ? 'completed' : 'in-progress' }
          : t
      )
    );
    this.saveToStorage();
  }

  updateTodo(id: number, changes: Partial<Todo>) {
    this._todos.update(list =>
      list.map(t => (t.id === id ? { ...t, ...changes } : t))
    );
    this.saveToStorage();
  }

  deleteTodo(id: number) {
    this._todos.update(list => list.filter(t => t.id !== id));
    this.saveToStorage();
  }

  clearTodos() {
    this._todos.set([]);
    this.saveToStorage();
  }
}

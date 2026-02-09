import { Component, Input, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoService } from "../../core/services/todo.services";
import { Todo } from "../../models/todo.model";
import { TodoItemComponent } from '../todo-item/todo.item.component';
import { TodoInputComponent } from '../todo-input/todo.input.component';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, TodoItemComponent, TodoInputComponent],
  templateUrl: './todo.list.component.html',
  styleUrls: ['./todo.list.component.css']
})
export class TodoListComponent {
  today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  @Input() set todos(value: Todo[] | undefined) {
    if (value) {
      this._inputTodos.set(value);
    }
  }

  @Input() set search(value: string | undefined) {
    this._searchTerm.set(value || '');
  }

  private _inputTodos = signal<Todo[] | undefined>(undefined);
  private _searchTerm = signal('');
  readonly todoList = computed(() => {
    const input = this._inputTodos();
    const list = input || this.todoService.getTodos();
    const q = (this._searchTerm() || '').toLowerCase().trim();
    if (!q) return list;
    return list.filter(t => {
      const title = (t.title || '').toLowerCase();
      const priority = (t.priority || '').toLowerCase();
      const status = (t.status || '').toLowerCase();
      return title.includes(q) || priority.includes(q) || status.includes(q);
    });
  });

  constructor(private todoService: TodoService) {}
}

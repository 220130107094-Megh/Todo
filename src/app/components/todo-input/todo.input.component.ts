import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TodoService } from "../../core/services/todo.services";
import { Priority } from '../../models/todo.model';

@Component({
  selector: 'app-todo-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.input.component.html',
  styleUrls: ['./todo.input.component.css']
})
export class TodoInputComponent {
  title = signal('');
  priority = signal<Priority>('medium');
  dueDate = signal('');
  showError = signal('');

  constructor(private todoService: TodoService) {}

  isFormValid(): boolean {
    return this.title().trim().length > 0 && this.dueDate().length > 0;
  }

  add() {
    // Reset error
    this.showError.set('');

    // Validate
    if (!this.title().trim()) {
      this.showError.set('Task title is required');
      return;
    }
    if (!this.dueDate()) {
      this.showError.set('Due date is required');
      return;
    }

    // Add todo
    this.todoService.addTodo(this.title().trim(), this.priority(), this.dueDate());
    
    // Reset form
    this.title.set('');
    this.priority.set('medium');
    this.dueDate.set('');
    this.showError.set('');
  }

  getPriorityColor(priority: Priority): string {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'low': return '#f97316';
      case 'medium': return '#3b82f6';
      default: return '#3b82f6';
    }
  }
}


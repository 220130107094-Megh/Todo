import { Component, Input, signal } from "@angular/core";
import { CommonModule } from '@angular/common';
import { Todo, Priority, TaskStatus } from "../../models/todo.model";
import { TodoService } from "../../core/services/todo.services";
import { NotificationService } from "../../core/services/notification.service";
import { DialogService } from "../../core/services/dialog.service";

@Component({
  selector: "app-todo-item",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./todo.item.component.html",
  styleUrls: ["./todo.item.component.css"]
})
export class TodoItemComponent {
  @Input() todo!: Todo;
  showMenu = signal(false);

  constructor(
    private todoService: TodoService,
    private notificationService: NotificationService,
    private dialogService: DialogService
  ) {}

  toggleMenu() {
    this.showMenu.update(v => !v);
  }

  updateStatus(status: TaskStatus) {
    this.todoService.updateStatus(this.todo.id, status);
    this.showMenu.set(false);
  }

  toggleVital() {
    this.todoService.toggleVital(this.todo.id);
  }

  startTask() {
    this.todoService.updateStatus(this.todo.id, 'in-progress');
  }

  completeTask() {
    this.todoService.updateStatus(this.todo.id, 'completed');
    this.notificationService.success(`✓ Task "${this.todo.title}" completed!`);
  }

  async delete() {
    const confirmed = await this.dialogService.confirm({
      title: 'Delete Task',
      message: `Are you sure you want to delete "${this.todo.title}"?`,
      confirmText: 'Yes, Delete',
      cancelText: 'Cancel'
    });

    if (confirmed) {
      this.todoService.deleteTodo(this.todo.id);
      this.notificationService.success(`🗑️ Task deleted successfully!`);
    }
  }

  setPriority(priority: Priority) {
    this.todoService.updatePriority(this.todo.id, priority);
    this.showMenu.set(false);
  }

  getPriorityColor(priority: Priority): string {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'low': return '#f97316';
      case 'medium': return '#3b82f6';
      default: return '#3b82f6';
    }
  }

  getStatusLabel(status: TaskStatus): string {
    switch (status) {
      case 'not-started': return 'Not Started';
      case 'in-progress': return 'In Progress';
      case 'completed': return 'Completed';
      default: return status;
    }
  }

  isOverdue(): boolean {
    return new Date(this.todo.dueDate) < new Date() && this.todo.status !== 'completed';
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
}


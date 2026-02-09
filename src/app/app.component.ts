import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoListComponent } from './components/todo-list/todo.list.component';
import { NotificationService } from './core/services/notification.service';
import { AuthComponent } from './components/auth/auth.component';
import { NotificationComponent } from './components/notification/notification.component';
import { ConfirmDialogComponent } from './components/dialog/confirm-dialog.component';
import { AuthService } from './core/services/auth.service';
import { TodoService } from './core/services/todo.services';

type ViewType = 'dashboard' | 'my-task' | 'profile';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TodoListComponent, AuthComponent, NotificationComponent, ConfirmDialogComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class App {
  protected readonly title = signal('todo-app');
  currentView = signal<ViewType>('dashboard');
  searchTerm = signal('');

  todaysTodos = computed(() => this.todoService.getTodaysTodos());
  todaysCompleted = computed(() => this.todaysTodos().filter(t => t.status === 'completed').length);
  todaysInProgress = computed(() => this.todaysTodos().filter(t => t.status === 'in-progress').length);
  todaysNotStarted = computed(() => this.todaysTodos().filter(t => t.status === 'not-started').length);

  constructor(public authService: AuthService, public todoService: TodoService, private notify: NotificationService) {}

  saveProfile(firstName: string, lastName: string, city: string, contact: string, password?: string) {
    const updated: any = {
      firstName: firstName?.trim(),
      lastName: lastName?.trim(),
      city: city?.trim(),
      contact: contact?.trim()
    };
    if (password && password.length >= 4) {
      updated.password = password;
    }

    const res = this.authService.updateUser(updated);
    if (res.success) {
      this.notify.success(res.message);
    } else {
      this.notify.error(res.message);
    }
  }

  onSearch(value: string) {
    this.searchTerm.set(value || '');
  }

  setView(view: ViewType) {
    this.currentView.set(view);
  }

  logout() {
    this.authService.logout();
    this.todoService.clearTodos();
  }

  getCurrentUser() {
    return this.authService.getCurrentUser();
  }

  getTodaysTodos() {
    return this.todaysTodos();
  }

  getAllTodos() {
    return this.todoService.getTodos();
  }
}


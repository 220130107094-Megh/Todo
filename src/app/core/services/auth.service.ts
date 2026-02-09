import { Injectable, signal, effect } from '@angular/core';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  city: string;
  contact: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private users: User[] = [];
  private _authState = signal<AuthState>({ user: null, isAuthenticated: false });
  
  readonly authState = this._authState;

  constructor() {
    this.initializeFromStorage();
  }

  private initializeFromStorage() {
    if (typeof localStorage !== 'undefined') {
      const storedUsers = localStorage.getItem('todos_users');
      const storedAuth = localStorage.getItem('todos_auth');
      
      if (storedUsers) {
        this.users = JSON.parse(storedUsers);
      }
      
      if (storedAuth) {
        this._authState.set(JSON.parse(storedAuth));
      }
    }
  }

  private saveToStorage() {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('todos_users', JSON.stringify(this.users));
      localStorage.setItem('todos_auth', JSON.stringify(this._authState()));
    }
  }

  register(firstName: string, lastName: string, email: string, password: string, city: string, contact: string): { success: boolean; message: string } {
    // Check if user already exists
    if (this.users.find(u => u.email === email)) {
      return { success: false, message: 'Email already registered' };
    }

    if (!email || !password || password.length < 4) {
      return { success: false, message: 'Invalid email or password (min 4 chars)' };
    }

    if (!firstName || !lastName || !city || !contact) {
      return { success: false, message: 'Please fill in all fields' };
    }

    const newUser: User = {
      id: Date.now().toString(),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      password,
      city: city.trim(),
      contact: contact.trim()
    };

    this.users.push(newUser);
    this.saveToStorage();
    // Don't auto-login, just return success
    return { success: true, message: 'Registration successful! Please log in.' };
  }

  login(email: string, password: string): { success: boolean; message: string } {
    if (!email || !password) {
      return { success: false, message: 'Email and password required' };
    }

    const user = this.users.find(u => u.email === email && u.password === password);

    if (!user) {
      return { success: false, message: 'Invalid credentials' };
    }

    this._authState.set({ user, isAuthenticated: true });
    this.saveToStorage();
    return { success: true, message: 'Login successful' };
  }

  logout() {
    this._authState.set({ user: null, isAuthenticated: false });
    this.saveToStorage();
  }

  isAuthenticated(): boolean {
    return this._authState().isAuthenticated;
  }

  getCurrentUser(): User | null {
    return this._authState().user;
  }

  updateUser(updated: Partial<User>): { success: boolean; message: string } {
    const current = this._authState().user;
    if (!current) {
      return { success: false, message: 'No authenticated user' };
    }

    const idx = this.users.findIndex(u => u.id === current.id);
    if (idx === -1) {
      return { success: false, message: 'User not found' };
    }

    // Prevent changing email to one that already exists
    if (updated.email && updated.email !== current.email) {
      if (this.users.find(u => u.email === updated.email)) {
        return { success: false, message: 'Email already in use' };
      }
    }

    const merged: User = { ...this.users[idx], ...updated } as User;
    this.users[idx] = merged;
    this._authState.set({ user: merged, isAuthenticated: true });
    this.saveToStorage();
    return { success: true, message: 'Profile updated' };
  }

  resetPassword(email: string, newPassword: string): { success: boolean; message: string } {
    if (!email || !newPassword || newPassword.length < 4) {
      return { success: false, message: 'Invalid email or password (min 4 chars)' };
    }

    const idx = this.users.findIndex(u => u.email === email);
    if (idx === -1) {
      return { success: false, message: 'Email not found' };
    }

    this.users[idx] = { ...this.users[idx], password: newPassword };
    // If this user is currently authenticated, update auth state as well
    if (this._authState().user?.email === email) {
      this._authState.set({ user: this.users[idx], isAuthenticated: true });
    }
    this.saveToStorage();
    return { success: true, message: 'Password updated. Please log in.' };
  }
}

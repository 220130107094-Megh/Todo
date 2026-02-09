import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css']
})
export class AuthComponent {
  isLoginMode = signal(true);
  isForgotMode = signal(false);
  
  // Login fields
  email = signal('');
  password = signal('');
  
  // Signup fields
  firstName = signal('');
  lastName = signal('');
  signupEmail = signal('');
  signupPassword = signal('');
  city = signal('');
  contact = signal('');
  
  message = signal('');
  messageType = signal<'success' | 'error' | ''>('');
  isLoading = signal(false);
  // Forgot password
  forgotEmail = signal('');
  forgotPassword = signal('');

  constructor(private authService: AuthService) {}

  toggleMode() {
    this.isLoginMode.update(v => !v);
    this.clearForm();
    this.message.set('');
  }

  toggleForgot(v?: boolean) {
    this.isForgotMode.set(typeof v === 'boolean' ? v : !this.isForgotMode());
    this.clearForm();
    this.message.set('');
  }

  clearForm() {
    this.email.set('');
    this.password.set('');
    this.firstName.set('');
    this.lastName.set('');
    this.signupEmail.set('');
    this.signupPassword.set('');
    this.city.set('');
    this.contact.set('');
    this.forgotEmail.set('');
    this.forgotPassword.set('');
  }

  submit() {
    this.messageType.set('');
    this.message.set('');

    if (this.isLoginMode()) {
      this.handleLogin();
    } else {
      this.handleSignup();
    }
  }

  private handleLogin() {
    const email = this.email().trim();
    const password = this.password().trim();

    if (!email || !password) {
      this.messageType.set('error');
      this.message.set('Please fill in all fields');
      return;
    }

    this.isLoading.set(true);

    setTimeout(() => {
      const result = this.authService.login(email, password);
      this.messageType.set(result.success ? 'success' : 'error');
      this.message.set(result.message);
      this.isLoading.set(false);

      if (result.success) {
        this.clearForm();
      }
    }, 500);
  }

  handleForgot() {
    const email = this.forgotEmail().trim();
    const newPass = this.forgotPassword().trim();

    if (!email || !newPass || newPass.length < 4) {
      this.messageType.set('error');
      this.message.set('Provide a valid email and password (min 4 chars)');
      return;
    }

    this.isLoading.set(true);
    setTimeout(() => {
      const res = this.authService.resetPassword(email, newPass);
      this.messageType.set(res.success ? 'success' : 'error');
      this.message.set(res.message);
      this.isLoading.set(false);

      if (res.success) {
        // redirect to login after brief delay
        setTimeout(() => {
          this.isForgotMode.set(false);
          this.isLoginMode.set(true);
          this.clearForm();
          this.message.set('');
        }, 1500);
      }
    }, 500);
  }

  private handleSignup() {
    const firstName = this.firstName().trim();
    const lastName = this.lastName().trim();
    const email = this.signupEmail().trim();
    const password = this.signupPassword().trim();
    const city = this.city().trim();
    const contact = this.contact().trim();

    if (!firstName || !lastName || !email || !password || !city || !contact) {
      this.messageType.set('error');
      this.message.set('Please fill in all fields');
      return;
    }

    if (password.length < 4) {
      this.messageType.set('error');
      this.message.set('Password must be at least 4 characters');
      return;
    }

    this.isLoading.set(true);

    setTimeout(() => {
      const result = this.authService.register(firstName, lastName, email, password, city, contact);
      this.messageType.set(result.success ? 'success' : 'error');
      this.message.set(result.message);
      this.isLoading.set(false);

      if (result.success) {
        setTimeout(() => {
          this.isLoginMode.set(true);
          this.clearForm();
          this.message.set('');
        }, 1500);
      }
    }, 500);
  }
}

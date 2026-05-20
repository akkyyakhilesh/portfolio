import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-page">
      <div class="login-card">
        <div class="login-brand">
          <span class="brand-icon">⬡</span>
          <h1>Admin Panel</h1>
          <p>Enter your password to continue</p>
        </div>
        <form (ngSubmit)="login()">
          <div class="field">
            <label>Password</label>
            <input type="password" [(ngModel)]="password" name="password"
                   placeholder="••••••••" class="input" autofocus />
          </div>
          <p class="error" *ngIf="error">{{ error }}</p>
          <button type="submit" class="btn-login">Sign In</button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-page {
      min-height: 100vh; background: #0a0a0c;
      display: flex; align-items: center; justify-content: center;
      padding: 2rem;
    }
    .login-card {
      width: 100%; max-width: 400px; padding: 3rem 2.5rem;
      background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.08);
      border-radius: 20px;
    }
    .login-brand { text-align: center; margin-bottom: 2.5rem; }
    .brand-icon { font-size: 2.5rem; color: #f59e0b; }
    .login-brand h1 {
      font-family: 'Playfair Display', serif; color: #f1f1f1;
      font-size: 1.8rem; margin: 0.5rem 0 0.25rem;
    }
    .login-brand p { color: #52525b; font-family: 'DM Sans', sans-serif; font-size: 0.9rem; }
    .field { margin-bottom: 1.5rem; }
    .field label {
      display: block; font-family: 'DM Sans', sans-serif;
      font-size: 0.85rem; color: #a1a1aa; margin-bottom: 0.5rem;
    }
    .input {
      width: 100%; padding: 0.85rem 1rem; background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.1); border-radius: 10px;
      color: #f1f1f1; font-size: 0.95rem; font-family: 'DM Sans', sans-serif;
      outline: none; box-sizing: border-box; transition: border-color 0.2s;
    }
    .input:focus { border-color: rgba(245,158,11,0.5); }
    .error { color: #ef4444; font-size: 0.85rem; margin-bottom: 1rem; font-family: 'DM Sans', sans-serif; }
    .btn-login {
      width: 100%; padding: 0.9rem; border-radius: 10px; border: none; cursor: pointer;
      background: linear-gradient(135deg, #f59e0b, #d97706); color: #0a0a0c;
      font-size: 0.95rem; font-weight: 700; font-family: 'DM Sans', sans-serif;
      transition: all 0.2s;
    }
    .btn-login:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(245,158,11,0.3); }
  `]
})
export class AdminLoginComponent {
  password = '';
  error = '';

  constructor(private router: Router) {
    if (localStorage.getItem('admin_auth') === 'true') {
      this.router.navigate(['/admin']);
    }
  }

  login() {
    if (this.password === environment.adminPassword) {
      localStorage.setItem('admin_auth', 'true');
      this.router.navigate(['/admin']);
    } else {
      this.error = 'Incorrect password. Please try again.';
      this.password = '';
    }
  }
}

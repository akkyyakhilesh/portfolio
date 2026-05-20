import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';

@Component({
  selector: 'app-admin-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="admin-layout">
      <aside class="sidebar" [class.open]="sidebarOpen">
        <div class="sidebar-header">
          <span class="sidebar-brand">[Admin]</span>
          <button class="sidebar-close" (click)="sidebarOpen=false">✕</button>
        </div>
        <nav class="sidebar-nav">
          <a routerLink="/admin/profile" routerLinkActive="active" class="nav-item" (click)="sidebarOpen=false">
            <span class="nav-icon">👤</span> Profile
          </a>
          <a routerLink="/admin/projects" routerLinkActive="active" class="nav-item" (click)="sidebarOpen=false">
            <span class="nav-icon">🚀</span> Projects
          </a>
          <a routerLink="/admin/blog" routerLinkActive="active" class="nav-item" (click)="sidebarOpen=false">
            <span class="nav-icon">📝</span> Blog
          </a>
          <a routerLink="/admin/gallery" routerLinkActive="active" class="nav-item" (click)="sidebarOpen=false">
            <span class="nav-icon">📸</span> Gallery
          </a>
          <a routerLink="/admin/messages" routerLinkActive="active" class="nav-item" (click)="sidebarOpen=false">
            <span class="nav-icon">💬</span> Messages
          </a>
        </nav>
        <div class="sidebar-footer">
          <a routerLink="/" class="nav-item">
            <span class="nav-icon">↗</span> View Site
          </a>
          <button class="nav-item logout-btn" (click)="logout()">
            <span class="nav-icon">⎋</span> Logout
          </button>
        </div>
      </aside>

      <div class="admin-main">
        <header class="admin-topbar">
          <button class="hamburger" (click)="sidebarOpen=true">☰</button>
          <span class="topbar-title">Portfolio Admin</span>
        </header>
        <div class="admin-content">
          <router-outlet />
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-layout {
      display: flex; min-height: 100vh; background: #0a0a0c;
      font-family: 'DM Sans', sans-serif;
    }
    .sidebar {
      width: 240px; flex-shrink: 0; background: #0d0d11;
      border-right: 1px solid rgba(255,255,255,0.06);
      display: flex; flex-direction: column;
      position: sticky; top: 0; height: 100vh; overflow-y: auto;
    }
    .sidebar-header {
      padding: 1.5rem 1.25rem; border-bottom: 1px solid rgba(255,255,255,0.06);
      display: flex; align-items: center; justify-content: space-between;
    }
    .sidebar-brand {
      font-family: 'JetBrains Mono', monospace; color: #f59e0b;
      font-size: 1rem; font-weight: 700; letter-spacing: 0.05em;
    }
    .sidebar-close { display: none; background: none; border: none; color: #52525b; cursor: pointer; font-size: 1.1rem; }
    .sidebar-nav { padding: 1rem 0.75rem; flex: 1; }
    .nav-item {
      display: flex; align-items: center; gap: 0.75rem;
      padding: 0.7rem 1rem; border-radius: 8px;
      color: #71717a; text-decoration: none; font-size: 0.9rem;
      transition: all 0.2s; margin-bottom: 0.25rem; cursor: pointer;
      background: none; border: none; width: 100%; text-align: left;
    }
    .nav-item:hover { color: #f1f1f1; background: rgba(255,255,255,0.04); }
    .nav-item.active { color: #f59e0b; background: rgba(245,158,11,0.08); font-weight: 600; }
    .nav-icon { font-size: 1rem; width: 20px; text-align: center; }
    .sidebar-footer {
      padding: 0.75rem; border-top: 1px solid rgba(255,255,255,0.06);
    }
    .logout-btn { color: #ef4444 !important; }
    .logout-btn:hover { background: rgba(239,68,68,0.08) !important; }

    .admin-main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
    .admin-topbar {
      display: none; padding: 1rem 1.25rem;
      background: #0d0d11; border-bottom: 1px solid rgba(255,255,255,0.06);
      align-items: center; gap: 1rem;
    }
    .hamburger {
      background: none; border: none; color: #a1a1aa;
      font-size: 1.25rem; cursor: pointer; padding: 0.25rem;
    }
    .topbar-title { font-family: 'JetBrains Mono', monospace; color: #f59e0b; font-size: 0.9rem; }
    .admin-content { flex: 1; padding: 2rem; overflow-y: auto; }

    @media (max-width: 768px) {
      .sidebar {
        position: fixed; inset: 0; z-index: 200; width: 260px;
        transform: translateX(-100%); transition: transform 0.3s;
      }
      .sidebar.open { transform: translateX(0); }
      .sidebar-close { display: block; }
      .admin-topbar { display: flex; }
      .admin-content { padding: 1.25rem; }
    }
  `]
})
export class AdminShellComponent {
  sidebarOpen = false;

  constructor(private router: Router) {}

  logout() {
    localStorage.removeItem('admin_auth');
    this.router.navigate(['/admin/login']);
  }
}

import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar" [class.scrolled]="isScrolled">
      <div class="nav-inner">
        <a routerLink="/" class="logo">
          <span class="logo-bracket">[</span>
          <span class="logo-text">Akkyy</span>
          <span class="logo-bracket">]</span>
        </a>

        <button class="menu-toggle" (click)="menuOpen = !menuOpen" [class.active]="menuOpen">
          <span></span><span></span><span></span>
        </button>

        <ul class="nav-links" [class.open]="menuOpen">
          <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" (click)="menuOpen=false">Home</a></li>
          <li><a routerLink="/projects" routerLinkActive="active" (click)="menuOpen=false">Projects</a></li>
          <li><a routerLink="/blog" routerLinkActive="active" (click)="menuOpen=false">Blog</a></li>
          <li><a routerLink="/gallery" routerLinkActive="active" (click)="menuOpen=false">Gallery</a></li>
          <li><a routerLink="/contact" routerLinkActive="active" class="nav-cta" (click)="menuOpen=false">Contact</a></li>
        </ul>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
      padding: 1.25rem 2rem;
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
      background: transparent;
    }
    .navbar.scrolled {
      background: rgba(10, 10, 12, 0.92);
      backdrop-filter: blur(20px);
      padding: 0.75rem 2rem;
      box-shadow: 0 1px 0 rgba(255,255,255,0.06);
    }
    .nav-inner {
      max-width: 1280px; margin: 0 auto;
      display: flex; align-items: center; justify-content: space-between;
    }
    .logo {
      text-decoration: none; font-size: 1.35rem; font-weight: 700;
      font-family: 'JetBrains Mono', 'Fira Code', monospace;
      letter-spacing: -0.02em;
    }
    .logo-bracket { color: #f59e0b; }
    .logo-text { color: #f1f1f1; }
    .nav-links {
      list-style: none; display: flex; gap: 0.25rem; margin: 0; padding: 0;
    }
    .nav-links a {
      text-decoration: none; color: #a1a1aa; font-size: 0.9rem;
      font-weight: 500; padding: 0.5rem 1rem; border-radius: 8px;
      transition: all 0.25s ease;
      font-family: 'DM Sans', sans-serif;
    }
    .nav-links a:hover { color: #f1f1f1; background: rgba(255,255,255,0.05); }
    .nav-links a.active { color: #f59e0b; background: rgba(245,158,11,0.08); }
    .nav-cta {
      background: linear-gradient(135deg, #f59e0b, #d97706) !important;
      color: #0a0a0c !important; font-weight: 600 !important;
      border-radius: 8px !important;
    }
    .nav-cta:hover { transform: translateY(-1px); box-shadow: 0 4px 20px rgba(245,158,11,0.3); }

    .menu-toggle { display: none; background: none; border: none; cursor: pointer;
      width: 28px; height: 20px; position: relative; z-index: 1001; }
    .menu-toggle span { display: block; width: 100%; height: 2px; background: #f1f1f1;
      position: absolute; left: 0; transition: all 0.3s ease; border-radius: 2px; }
    .menu-toggle span:nth-child(1) { top: 0; }
    .menu-toggle span:nth-child(2) { top: 9px; }
    .menu-toggle span:nth-child(3) { top: 18px; }
    .menu-toggle.active span:nth-child(1) { top: 9px; transform: rotate(45deg); }
    .menu-toggle.active span:nth-child(2) { opacity: 0; }
    .menu-toggle.active span:nth-child(3) { top: 9px; transform: rotate(-45deg); }

    @media (max-width: 768px) {
      .menu-toggle { display: block; }
      .nav-links {
        position: fixed; top: 0; right: -100%; width: 70vw; height: 100vh;
        flex-direction: column; padding: 5rem 2rem;
        background: rgba(10,10,12,0.98); backdrop-filter: blur(20px);
        transition: right 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        gap: 0.5rem;
      }
      .nav-links.open { right: 0; }
      .nav-links a { font-size: 1.1rem; padding: 0.75rem 1rem; }
    }
  `]
})
export class NavbarComponent {
  isScrolled = false;
  menuOpen = false;

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        this.isScrolled = window.scrollY > 50;
      });
    }
  }
}

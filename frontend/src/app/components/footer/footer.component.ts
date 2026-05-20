import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="footer-inner">
        <div class="footer-grid">
          <div class="footer-brand">
            <span class="footer-logo">[Akkyy]</span>
            <p class="footer-tagline">Building digital experiences<br/>that matter.</p>
          </div>
          <div class="footer-links">
            <h4>Navigate</h4>
            <a routerLink="/">Home</a>
            <a routerLink="/projects">Projects</a>
            <a routerLink="/blog">Blog</a>
            <a routerLink="/gallery">Gallery</a>
          </div>
          <div class="footer-links">
            <h4>Connect</h4>
            <a routerLink="/contact">Contact Me</a>
            <a href="https://www.linkedin.com/in/akkyyakhilesh/" target="_blank">LinkedIn</a>
            <a href="https://github.com/akkyyakhilesh" target="_blank">GitHub</a>
            <a href="https://x.com/AkkyyAkhilesh" target="_blank">Twitter / X</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; {{ currentYear }} — Designed & Built with passion</span>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #0a0a0c; border-top: 1px solid rgba(255,255,255,0.06);
      padding: 4rem 2rem 2rem;
      font-family: 'DM Sans', sans-serif;
    }
    .footer-inner { max-width: 1280px; margin: 0 auto; }
    .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 3rem; margin-bottom: 3rem; }
    .footer-logo {
      font-family: 'JetBrains Mono', monospace; font-size: 1.25rem;
      font-weight: 700; color: #f59e0b; display: block; margin-bottom: 0.75rem;
    }
    .footer-tagline { color: #71717a; font-size: 0.95rem; line-height: 1.6; }
    .footer-links h4 { color: #f1f1f1; font-size: 0.85rem; text-transform: uppercase;
      letter-spacing: 0.08em; margin-bottom: 1rem; font-weight: 600; }
    .footer-links a {
      display: block; color: #71717a; text-decoration: none; font-size: 0.9rem;
      margin-bottom: 0.6rem; transition: color 0.2s;
    }
    .footer-links a:hover { color: #f59e0b; }
    .footer-bottom {
      border-top: 1px solid rgba(255,255,255,0.06); padding-top: 1.5rem;
      text-align: center; color: #52525b; font-size: 0.8rem;
    }
    @media (max-width: 768px) {
      .footer-grid { grid-template-columns: 1fr; gap: 2rem; }
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}

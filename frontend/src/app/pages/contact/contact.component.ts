import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../services/api.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="contact-hero">
      <div class="hero-bg">
        <div class="grain"></div>
        <div class="glow glow-1"></div>
        <div class="glow glow-2"></div>
      </div>
      <div class="hero-inner">
        <span class="section-tag">Contact</span>
        <h1 class="page-title">Get In Touch</h1>
        <p class="page-desc">Have a question, idea, or just want to say hello? I'd love to hear from you.</p>
      </div>
    </section>

    <section class="contact-content">
      <div class="content-inner">
        <div class="contact-grid">
          <!-- Contact form -->
          <div class="form-card">
            <form (ngSubmit)="onSubmit()" *ngIf="!submitted">
              <div class="form-group">
                <label for="name">Full Name</label>
                <input id="name" type="text" [(ngModel)]="form.name" name="name"
                       placeholder="John Doe" required class="form-input" />
              </div>
              <div class="form-group">
                <label for="email">Email Address</label>
                <input id="email" type="email" [(ngModel)]="form.email" name="email"
                       placeholder="john@example.com" required class="form-input" />
              </div>
              <div class="form-group">
                <label for="subject">Subject</label>
                <input id="subject" type="text" [(ngModel)]="form.subject" name="subject"
                       placeholder="What's this about?" required class="form-input" />
              </div>
              <div class="form-group">
                <label for="message">Message</label>
                <textarea id="message" [(ngModel)]="form.message" name="message"
                          placeholder="Tell me about your project or idea..."
                          required class="form-input form-textarea" rows="6"></textarea>
              </div>
              <button type="submit" class="btn btn-primary" [disabled]="sending">
                {{ sending ? 'Sending...' : 'Send Message' }}
              </button>
              <p class="form-error" *ngIf="error">{{ error }}</p>
            </form>

            <div class="success-state" *ngIf="submitted">
              <div class="success-icon">✓</div>
              <h3>Message Sent!</h3>
              <p>Thank you for reaching out. I'll get back to you as soon as possible.</p>
              <button class="btn btn-outline" (click)="resetForm()">Send Another</button>
            </div>
          </div>

          <!-- Contact info sidebar -->
          <div class="info-sidebar">
            <div class="info-card">
              <div class="info-icon">📧</div>
              <h4>Email</h4>
              <p>akkyyakhilesh&#64;gmail.com</p>
            </div>
            <div class="info-card">
              <div class="info-icon">📍</div>
              <h4>Location</h4>
              <p>Bengaluru, India</p>
            </div>
            <div class="info-card">
              <div class="info-icon">💼</div>
              <h4>Availability</h4>
              <p>Open to freelance & full-time opportunities</p>
            </div>

            <div class="social-links">
              <h4>Connect</h4>
              <div class="social-row">
                <a href="https://github.com/akkyyakhilesh" target="_blank" class="social-chip">GitHub</a>
                <a href="https://www.linkedin.com/in/akkyyakhilesh/" target="_blank" class="social-chip">LinkedIn</a>
                <a href="https://x.com/AkkyyAkhilesh" target="_blank" class="social-chip">Twitter / X</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contact-hero {
      position: relative; padding: 8rem 2rem 4rem; text-align: center;
      background: #0a0a0c; overflow: hidden;
    }
    .hero-bg { position: absolute; inset: 0; }
    .grain {
      position: absolute; inset: 0; opacity: 0.03;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }
    .glow { position: absolute; border-radius: 50%; filter: blur(120px); opacity: 0.12; }
    .glow-1 { width: 400px; height: 400px; background: #10b981; top: -150px; left: -100px; }
    .glow-2 { width: 400px; height: 400px; background: #f59e0b; bottom: -150px; right: -100px; }
    .hero-inner { position: relative; z-index: 1; }
    .section-tag {
      display: inline-block; font-family: 'JetBrains Mono', monospace;
      font-size: 0.8rem; color: #f59e0b; letter-spacing: 0.1em;
      text-transform: uppercase; margin-bottom: 0.75rem;
      padding: 0.3rem 0.8rem; border: 1px solid rgba(245,158,11,0.2);
      border-radius: 4px; background: rgba(245,158,11,0.05);
    }
    .page-title {
      font-family: 'Playfair Display', serif; font-size: clamp(2.2rem, 4vw, 3.5rem);
      color: #f1f1f1; font-weight: 700; margin-bottom: 0.75rem; letter-spacing: -0.02em;
    }
    .page-desc {
      color: #71717a; font-size: 1.1rem; font-family: 'DM Sans', sans-serif;
      max-width: 500px; margin: 0 auto;
    }

    .contact-content { padding: 3rem 2rem 6rem; background: #0a0a0c; }
    .content-inner { max-width: 1000px; margin: 0 auto; }
    .contact-grid { display: grid; grid-template-columns: 1.4fr 0.6fr; gap: 3rem; align-items: start; }

    .form-card {
      padding: 2.5rem; border-radius: 20px;
      background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06);
    }
    .form-group { margin-bottom: 1.5rem; }
    .form-group label {
      display: block; font-family: 'DM Sans', sans-serif; font-size: 0.9rem;
      color: #a1a1aa; margin-bottom: 0.5rem; font-weight: 500;
    }
    .form-input {
      width: 100%; padding: 0.85rem 1rem; background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.08); border-radius: 10px;
      color: #f1f1f1; font-size: 0.95rem; font-family: 'DM Sans', sans-serif;
      outline: none; transition: border-color 0.2s; box-sizing: border-box;
    }
    .form-input::placeholder { color: #3f3f46; }
    .form-input:focus { border-color: rgba(245,158,11,0.4); }
    .form-textarea { resize: vertical; min-height: 120px; }

    .btn {
      display: inline-flex; align-items: center; padding: 0.85rem 2rem;
      border-radius: 10px; font-size: 0.95rem; font-weight: 600;
      text-decoration: none; transition: all 0.3s ease;
      font-family: 'DM Sans', sans-serif; cursor: pointer; border: none;
    }
    .btn-primary {
      background: linear-gradient(135deg, #f59e0b, #d97706); color: #0a0a0c;
      width: 100%; justify-content: center;
    }
    .btn-primary:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(245,158,11,0.3); }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .btn-outline {
      border: 1.5px solid rgba(255,255,255,0.15); color: #f1f1f1; background: transparent;
    }
    .btn-outline:hover { border-color: #f59e0b; color: #f59e0b; }
    .form-error { color: #ef4444; font-size: 0.85rem; margin-top: 1rem; font-family: 'DM Sans', sans-serif; }

    .success-state { text-align: center; padding: 2rem 0; }
    .success-icon {
      width: 64px; height: 64px; border-radius: 50%;
      background: linear-gradient(135deg, #f59e0b, #d97706); color: #0a0a0c;
      font-size: 1.75rem; font-weight: 700; display: flex; align-items: center;
      justify-content: center; margin: 0 auto 1.5rem;
    }
    .success-state h3 {
      font-family: 'Playfair Display', serif; color: #f1f1f1;
      font-size: 1.5rem; margin-bottom: 0.5rem;
    }
    .success-state p {
      color: #71717a; font-family: 'DM Sans', sans-serif;
      margin-bottom: 1.5rem; font-size: 0.95rem;
    }

    .info-sidebar { display: flex; flex-direction: column; gap: 1.25rem; }
    .info-card {
      padding: 1.5rem; border-radius: 14px;
      background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06);
      transition: border-color 0.3s;
    }
    .info-card:hover { border-color: rgba(245,158,11,0.15); }
    .info-icon { font-size: 1.5rem; margin-bottom: 0.75rem; }
    .info-card h4 {
      font-family: 'DM Sans', sans-serif; color: #f1f1f1;
      font-size: 0.95rem; margin-bottom: 0.35rem; font-weight: 600;
    }
    .info-card p {
      color: #71717a; font-size: 0.9rem; font-family: 'DM Sans', sans-serif; line-height: 1.4;
    }

    .social-links {
      padding: 1.5rem; border-radius: 14px;
      background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06);
    }
    .social-links h4 {
      font-family: 'DM Sans', sans-serif; color: #f1f1f1;
      font-size: 0.95rem; margin-bottom: 0.75rem; font-weight: 600;
    }
    .social-row { display: flex; gap: 0.5rem; flex-wrap: wrap; }
    .social-chip {
      padding: 0.4rem 0.9rem; border-radius: 6px; font-size: 0.8rem;
      background: rgba(255,255,255,0.04); color: #a1a1aa;
      text-decoration: none; font-family: 'JetBrains Mono', monospace;
      border: 1px solid rgba(255,255,255,0.06); transition: all 0.2s;
    }
    .social-chip:hover { border-color: #f59e0b; color: #f59e0b; }

    @media (max-width: 768px) {
      .contact-grid { grid-template-columns: 1fr; }
      .info-sidebar { order: -1; }
    }
  `]
})
export class ContactComponent {
  form = { name: '', email: '', subject: '', message: '' };
  sending = false;
  submitted = false;
  error = '';

  constructor(private contactService: ContactService) {}

  onSubmit() {
    if (!this.form.name || !this.form.email || !this.form.subject || !this.form.message) {
      this.error = 'Please fill in all fields.';
      return;
    }
    this.sending = true;
    this.error = '';
    this.contactService.send(this.form).subscribe({
      next: () => {
        this.sending = false;
        this.submitted = true;
      },
      error: () => {
        this.sending = false;
        this.error = 'Something went wrong. Please try again later.';
      }
    });
  }

  resetForm() {
    this.form = { name: '', email: '', subject: '', message: '' };
    this.submitted = false;
    this.error = '';
  }
}

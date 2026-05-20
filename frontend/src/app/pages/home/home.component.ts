import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProfileService } from '../../services/api.service';
import { Profile } from '../../models/models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- ── Hero Section ─────────────────────────────── -->
    <section class="hero">
      <div class="hero-bg">
        <div class="grain"></div>
        <div class="glow glow-1"></div>
        <div class="glow glow-2"></div>
      </div>
      <div class="hero-content">
        <div class="hero-text">
          <p class="hero-greeting">Hello, I'm</p>
          <h1 class="hero-name">{{ profile?.fullName || 'Your Name' }}</h1>
          <h2 class="hero-title">{{ profile?.title || 'Full Stack Developer' }}</h2>
          <p class="hero-bio">{{ profile?.bio }}</p>
          <div class="hero-actions">
            <a routerLink="/projects" class="btn btn-primary">View My Work</a>
            <a routerLink="/contact" class="btn btn-outline">Get In Touch</a>
          </div>
          <div class="hero-socials" *ngIf="profile">
            <a *ngIf="profile.gitHubUrl" [href]="profile.gitHubUrl" target="_blank" class="social-link">GitHub</a>
            <a *ngIf="profile.linkedInUrl" [href]="profile.linkedInUrl" target="_blank" class="social-link">LinkedIn</a>
            <a *ngIf="profile.twitterUrl" [href]="profile.twitterUrl" target="_blank" class="social-link">Twitter</a>
          </div>
        </div>
        <div class="hero-visual">
          <div class="avatar-frame">
            <div class="avatar-ring"></div>
            <img *ngIf="profile?.profileImageUrl"
                 [src]="profile?.profileImageUrl"
                 [alt]="profile?.fullName"
                 class="avatar-img" />
            <div *ngIf="!profile?.profileImageUrl" class="avatar-placeholder">
              <span>{{ getInitials() }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="scroll-indicator">
        <span>Scroll</span>
        <div class="scroll-line"></div>
      </div>
    </section>

    <!-- ── Skills Section ───────────────────────────── -->
    <section class="section skills-section" *ngIf="profile && profile.skills.length">
      <div class="section-inner">
        <span class="section-tag">Expertise</span>
        <h2 class="section-title">Skills & Technologies</h2>
        <div class="skills-grid">
          <div class="skill-category" *ngFor="let cat of skillCategories">
            <h3 class="cat-name">{{ cat }}</h3>
            <div class="skill-items">
              <div class="skill-item" *ngFor="let skill of getSkillsByCategory(cat)">
                <div class="skill-header">
                  <span class="skill-name">{{ skill.name }}</span>
                  <span class="skill-pct">{{ skill.proficiency }}%</span>
                </div>
                <div class="skill-bar">
                  <div class="skill-fill" [style.width.%]="skill.proficiency"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Experience Section ───────────────────────── -->
    <section class="section experience-section" *ngIf="profile && profile.experiences.length">
      <div class="section-inner">
        <span class="section-tag">Career</span>
        <h2 class="section-title">Experience</h2>
        <div class="timeline">
          <div class="timeline-item" *ngFor="let exp of profile.experiences; let i = index">
            <div class="timeline-marker">
              <div class="marker-dot" [class.current]="exp.isCurrent"></div>
              <div class="marker-line" *ngIf="i < profile.experiences.length - 1"></div>
            </div>
            <div class="timeline-content">
              <span class="timeline-date">
                {{ exp.startDate | date:'MMM yyyy' }} —
                {{ exp.isCurrent ? 'Present' : (exp.endDate | date:'MMM yyyy') }}
              </span>
              <h3 class="timeline-role">{{ exp.position }}</h3>
              <h4 class="timeline-company">{{ exp.company }}
                <span *ngIf="exp.location"> · {{ exp.location }}</span>
              </h4>
              <p class="timeline-desc" *ngIf="exp.description">{{ exp.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Education Section ────────────────────────── -->
    <section class="section education-section" *ngIf="profile && profile.educations.length">
      <div class="section-inner">
        <span class="section-tag">Education</span>
        <h2 class="section-title">Academic Background</h2>
        <div class="edu-grid">
          <div class="edu-card" *ngFor="let edu of profile.educations">
            <div class="edu-period">{{ edu.startDate | date:'yyyy' }} — {{ edu.endDate ? (edu.endDate | date:'yyyy') : 'Present' }}</div>
            <h3 class="edu-degree">{{ edu.degree }}</h3>
            <h4 class="edu-institution">{{ edu.institution }}</h4>
            <p class="edu-field" *ngIf="edu.fieldOfStudy">{{ edu.fieldOfStudy }}</p>
            <p class="edu-desc" *ngIf="edu.description">{{ edu.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ── CTA Section ──────────────────────────────── -->
    <section class="cta-section">
      <div class="section-inner">
        <h2 class="cta-title">Let's Build Something<br/><span class="cta-accent">Together</span></h2>
        <p class="cta-desc">I'm always open to new opportunities and interesting projects.</p>
        <a routerLink="/contact" class="btn btn-primary btn-lg">Start a Conversation</a>
      </div>
    </section>
  `,
  styles: [`
    /* ── Hero ────────────────────────────────────── */
    .hero {
      min-height: 100vh; position: relative; display: flex; align-items: center;
      justify-content: center; padding: 6rem 2rem 4rem; overflow: hidden;
      background: #0a0a0c;
    }
    .hero-bg { position: absolute; inset: 0; }
    .grain {
      position: absolute; inset: 0; opacity: 0.03;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }
    .glow {
      position: absolute; border-radius: 50%; filter: blur(120px); opacity: 0.15;
    }
    .glow-1 { width: 600px; height: 600px; background: #f59e0b; top: -200px; right: -100px; }
    .glow-2 { width: 500px; height: 500px; background: #3b82f6; bottom: -200px; left: -100px; }

    .hero-content {
      position: relative; z-index: 1; max-width: 1280px; width: 100%;
      display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 4rem; align-items: center;
    }
    .hero-greeting {
      font-family: 'JetBrains Mono', monospace; color: #f59e0b;
      font-size: 1rem; margin-bottom: 0.75rem; letter-spacing: 0.05em;
    }
    .hero-name {
      font-family: 'Playfair Display', 'Georgia', serif;
      font-size: clamp(2.5rem, 5vw, 4.5rem); font-weight: 700;
      color: #f1f1f1; line-height: 1.1; margin-bottom: 0.5rem;
      letter-spacing: -0.02em;
    }
    .hero-title {
      font-family: 'DM Sans', sans-serif; font-size: clamp(1.1rem, 2vw, 1.5rem);
      color: #a1a1aa; font-weight: 400; margin-bottom: 1.5rem;
    }
    .hero-bio {
      color: #71717a; font-size: 1.05rem; line-height: 1.7;
      max-width: 520px; margin-bottom: 2rem;
      font-family: 'DM Sans', sans-serif;
    }
    .hero-actions { display: flex; gap: 1rem; margin-bottom: 2.5rem; flex-wrap: wrap; }

    .btn {
      display: inline-flex; align-items: center; padding: 0.85rem 2rem;
      border-radius: 10px; font-size: 0.95rem; font-weight: 600;
      text-decoration: none; transition: all 0.3s ease;
      font-family: 'DM Sans', sans-serif; cursor: pointer; border: none;
    }
    .btn-primary {
      background: linear-gradient(135deg, #f59e0b, #d97706); color: #0a0a0c;
    }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(245,158,11,0.3); }
    .btn-outline {
      border: 1.5px solid rgba(255,255,255,0.15); color: #f1f1f1; background: transparent;
    }
    .btn-outline:hover { border-color: #f59e0b; color: #f59e0b; }
    .btn-lg { padding: 1rem 2.5rem; font-size: 1.05rem; }

    .hero-socials { display: flex; gap: 1.5rem; }
    .social-link {
      color: #52525b; text-decoration: none; font-size: 0.85rem;
      font-family: 'JetBrains Mono', monospace; transition: color 0.2s;
      letter-spacing: 0.02em;
    }
    .social-link:hover { color: #f59e0b; }

    .hero-visual { display: flex; justify-content: center; }
    .avatar-frame { position: relative; width: 340px; height: 340px; }
    .avatar-ring {
      position: absolute; inset: -6px; border-radius: 50%;
      border: 2px solid transparent;
      background: linear-gradient(135deg, #f59e0b, #3b82f6, #f59e0b) border-box;
      -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor; mask-composite: exclude;
      animation: spin 8s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .avatar-img {
      width: 100%; height: 100%; border-radius: 50%;
      object-fit: cover; display: block;
    }
    .avatar-placeholder {
      width: 100%; height: 100%; border-radius: 50%;
      background: linear-gradient(135deg, #1a1a2e, #16213e);
      display: flex; align-items: center; justify-content: center;
      font-family: 'Playfair Display', serif; font-size: 5rem;
      color: #f59e0b; font-weight: 700;
    }

    .scroll-indicator {
      position: absolute; bottom: 2rem; left: 50%; transform: translateX(-50%);
      display: flex; flex-direction: column; align-items: center; gap: 0.5rem;
      color: #52525b; font-size: 0.75rem; font-family: 'JetBrains Mono', monospace;
      letter-spacing: 0.1em; text-transform: uppercase;
    }
    .scroll-line { width: 1px; height: 40px; background: linear-gradient(to bottom, #52525b, transparent);
      animation: scrollPulse 2s ease-in-out infinite; }
    @keyframes scrollPulse { 0%,100% { opacity: 1; } 50% { opacity: 0.3; } }

    /* ── Sections ────────────────────────────────── */
    .section { padding: 6rem 2rem; background: #0a0a0c; }
    .section-inner { max-width: 1080px; margin: 0 auto; }
    .section-tag {
      display: inline-block; font-family: 'JetBrains Mono', monospace;
      font-size: 0.8rem; color: #f59e0b; letter-spacing: 0.1em;
      text-transform: uppercase; margin-bottom: 0.75rem;
      padding: 0.3rem 0.8rem; border: 1px solid rgba(245,158,11,0.2);
      border-radius: 4px; background: rgba(245,158,11,0.05);
    }
    .section-title {
      font-family: 'Playfair Display', serif; font-size: clamp(2rem, 3.5vw, 2.8rem);
      color: #f1f1f1; margin-bottom: 3rem; font-weight: 700; letter-spacing: -0.02em;
    }

    /* ── Skills ──────────────────────────────────── */
    .skills-section { background: #0c0c10; }
    .skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2.5rem; }
    .cat-name {
      font-family: 'DM Sans', sans-serif; font-size: 1rem; color: #d4d4d8;
      font-weight: 600; margin-bottom: 1.25rem;
      padding-bottom: 0.5rem; border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .skill-item { margin-bottom: 1rem; }
    .skill-header { display: flex; justify-content: space-between; margin-bottom: 0.35rem; }
    .skill-name { color: #a1a1aa; font-size: 0.9rem; font-family: 'DM Sans', sans-serif; }
    .skill-pct { color: #52525b; font-size: 0.8rem; font-family: 'JetBrains Mono', monospace; }
    .skill-bar { height: 4px; background: rgba(255,255,255,0.06); border-radius: 2px; overflow: hidden; }
    .skill-fill {
      height: 100%; border-radius: 2px;
      background: linear-gradient(90deg, #f59e0b, #fbbf24);
      transition: width 1s ease;
    }

    /* ── Timeline ────────────────────────────────── */
    .timeline { position: relative; }
    .timeline-item { display: flex; gap: 2rem; margin-bottom: 2.5rem; }
    .timeline-marker { display: flex; flex-direction: column; align-items: center; padding-top: 0.35rem; }
    .marker-dot {
      width: 12px; height: 12px; border-radius: 50%;
      border: 2px solid #3f3f46; background: #0a0a0c; flex-shrink: 0;
    }
    .marker-dot.current { border-color: #f59e0b; background: #f59e0b; box-shadow: 0 0 12px rgba(245,158,11,0.4); }
    .marker-line { width: 1px; flex: 1; background: rgba(255,255,255,0.06); margin-top: 0.5rem; }
    .timeline-date {
      font-family: 'JetBrains Mono', monospace; font-size: 0.8rem;
      color: #52525b; margin-bottom: 0.35rem;
    }
    .timeline-role { color: #f1f1f1; font-size: 1.15rem; font-weight: 600;
      font-family: 'DM Sans', sans-serif; margin-bottom: 0.25rem; }
    .timeline-company { color: #f59e0b; font-size: 0.95rem; font-weight: 500;
      font-family: 'DM Sans', sans-serif; margin-bottom: 0.5rem; }
    .timeline-company span { color: #52525b; }
    .timeline-desc { color: #71717a; font-size: 0.9rem; line-height: 1.6;
      font-family: 'DM Sans', sans-serif; max-width: 600px; }

    /* ── Education ───────────────────────────────── */
    .education-section { background: #0c0c10; }
    .edu-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; }
    .edu-card {
      padding: 2rem; border-radius: 16px;
      background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06);
      transition: border-color 0.3s;
    }
    .edu-card:hover { border-color: rgba(245,158,11,0.2); }
    .edu-period { font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; color: #f59e0b; margin-bottom: 0.5rem; }
    .edu-degree { color: #f1f1f1; font-size: 1.15rem; font-weight: 600;
      font-family: 'DM Sans', sans-serif; margin-bottom: 0.25rem; }
    .edu-institution { color: #a1a1aa; font-size: 0.95rem; font-weight: 400;
      font-family: 'DM Sans', sans-serif; margin-bottom: 0.25rem; }
    .edu-field { color: #71717a; font-size: 0.85rem; font-family: 'DM Sans', sans-serif; }
    .edu-desc { color: #52525b; font-size: 0.85rem; line-height: 1.5;
      font-family: 'DM Sans', sans-serif; margin-top: 0.5rem; }

    /* ── CTA ─────────────────────────────────────── */
    .cta-section {
      padding: 6rem 2rem; text-align: center; background: #0a0a0c;
      border-top: 1px solid rgba(255,255,255,0.04);
    }
    .cta-title {
      font-family: 'Playfair Display', serif; font-size: clamp(2rem, 4vw, 3.5rem);
      color: #f1f1f1; margin-bottom: 1rem; font-weight: 700;
    }
    .cta-accent { color: #f59e0b; }
    .cta-desc { color: #71717a; font-size: 1.1rem; margin-bottom: 2rem;
      font-family: 'DM Sans', sans-serif; }

    @media (max-width: 768px) {
      .hero-content { grid-template-columns: 1fr; text-align: center; }
      .hero-visual { order: -1; }
      .avatar-frame { width: 220px; height: 220px; }
      .hero-actions { justify-content: center; }
      .hero-socials { justify-content: center; }
      .hero-bio { margin: 0 auto 2rem; }
      .timeline-item { gap: 1rem; }
    }
  `]
})
export class HomeComponent implements OnInit {
  profile: Profile | null = null;
  skillCategories: string[] = [];

  constructor(private profileService: ProfileService) {}

  ngOnInit() {
    this.profileService.getProfile().subscribe({
      next: (p) => {
        this.profile = p;
        this.skillCategories = [...new Set(p.skills.map(s => s.category))];
      },
      error: () => {
        // Use fallback data if API is not available
        this.profile = {
          id: 1, fullName: 'Your Name', title: 'Full Stack Developer',
          bio: 'Welcome to my portfolio. Edit your profile through the admin panel to personalize this page.',
          skills: [], experiences: [], educations: []
        };
      }
    });
  }

  getInitials(): string {
    return (this.profile?.fullName || 'YN').split(' ').map(n => n[0]).join('').toUpperCase();
  }

  getSkillsByCategory(cat: string) {
    return this.profile?.skills.filter(s => s.category === cat) || [];
  }
}

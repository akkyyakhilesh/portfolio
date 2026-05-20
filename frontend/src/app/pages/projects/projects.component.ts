import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectService } from '../../services/api.service';
import { ProjectList } from '../../models/models';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="projects-hero">
      <div class="hero-bg">
        <div class="grain"></div>
        <div class="glow glow-1"></div>
        <div class="glow glow-2"></div>
      </div>
      <div class="hero-inner">
        <span class="section-tag">Portfolio</span>
        <h1 class="page-title">Projects</h1>
        <p class="page-desc">A curated collection of things I've built, designed, and shipped.</p>
      </div>
    </section>

    <section class="projects-content">
      <div class="content-inner">
        <!-- Category filters -->
        <div class="filter-bar" *ngIf="categories.length">
          <button class="filter-btn" [class.active]="!activeCategory" (click)="filterCategory('')">All</button>
          <button class="filter-btn" *ngFor="let cat of categories"
                  [class.active]="activeCategory === cat"
                  (click)="filterCategory(cat)">{{ cat }}</button>
        </div>

        <!-- Projects grid -->
        <div class="projects-grid" *ngIf="projects.length; else noProjects">
          <article class="project-card" *ngFor="let project of projects"
                   [class.featured]="project.isFeatured">
            <div class="card-image">
              <img *ngIf="project.imageUrl" [src]="project.imageUrl" [alt]="project.title" loading="lazy" />
              <div *ngIf="!project.imageUrl" class="card-placeholder">
                <span>{{ project.title.charAt(0) }}</span>
              </div>
              <div class="card-overlay">
                <div class="overlay-links">
                  <a *ngIf="project.liveUrl" [href]="project.liveUrl" target="_blank" class="overlay-btn">
                    Live Demo ↗
                  </a>
                  <a *ngIf="project.gitHubUrl" [href]="project.gitHubUrl" target="_blank" class="overlay-btn outline">
                    Source Code
                  </a>
                </div>
              </div>
              <span class="featured-badge" *ngIf="project.isFeatured">★ Featured</span>
            </div>
            <div class="card-body">
              <span class="card-category" *ngIf="project.category">{{ project.category }}</span>
              <h3 class="card-title">{{ project.title }}</h3>
              <p class="card-desc">{{ project.description }}</p>
              <div class="card-tech" *ngIf="project.technologies">
                <span class="tech-tag" *ngFor="let tech of project.technologies.split(',')">
                  {{ tech.trim() }}
                </span>
              </div>
            </div>
          </article>
        </div>

        <ng-template #noProjects>
          <div class="empty-state">
            <span class="empty-icon">🚀</span>
            <h3>No projects yet</h3>
            <p>Projects will be showcased here once added.</p>
          </div>
        </ng-template>
      </div>
    </section>
  `,
  styles: [`
    .projects-hero {
      position: relative; padding: 8rem 2rem 4rem; text-align: center;
      background: #0a0a0c; overflow: hidden;
    }
    .hero-bg { position: absolute; inset: 0; }
    .grain {
      position: absolute; inset: 0; opacity: 0.03;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }
    .glow { position: absolute; border-radius: 50%; filter: blur(120px); opacity: 0.12; }
    .glow-1 { width: 500px; height: 500px; background: #3b82f6; top: -200px; left: -100px; }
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
    .page-desc { color: #71717a; font-size: 1.1rem; font-family: 'DM Sans', sans-serif; }

    .projects-content { padding: 3rem 2rem 6rem; background: #0a0a0c; }
    .content-inner { max-width: 1200px; margin: 0 auto; }

    .filter-bar {
      display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 2.5rem;
      justify-content: center;
    }
    .filter-btn {
      padding: 0.5rem 1.25rem; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1);
      background: transparent; color: #71717a; font-size: 0.9rem; cursor: pointer;
      font-family: 'DM Sans', sans-serif; transition: all 0.2s;
    }
    .filter-btn:hover { border-color: #f59e0b; color: #f59e0b; }
    .filter-btn.active { background: #f59e0b; color: #0a0a0c; border-color: #f59e0b; font-weight: 600; }

    .projects-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 2rem;
    }
    .project-card {
      border-radius: 16px; overflow: hidden;
      background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06);
      transition: all 0.3s;
    }
    .project-card:hover { border-color: rgba(245,158,11,0.25); transform: translateY(-6px);
      box-shadow: 0 20px 60px rgba(0,0,0,0.3); }
    .project-card.featured { grid-column: span 2; }

    .card-image {
      position: relative; height: 240px; overflow: hidden; background: #111118;
    }
    .project-card.featured .card-image { height: 320px; }
    .card-image img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s; }
    .project-card:hover .card-image img { transform: scale(1.08); }
    .card-placeholder {
      width: 100%; height: 100%;
      background: linear-gradient(135deg, #1a1a2e, #0f0f1a);
      display: flex; align-items: center; justify-content: center;
      font-family: 'Playfair Display', serif; font-size: 4rem;
      color: rgba(245,158,11,0.2); font-weight: 700;
    }
    .card-overlay {
      position: absolute; inset: 0; background: rgba(10,10,12,0.85);
      display: flex; align-items: center; justify-content: center;
      opacity: 0; transition: opacity 0.3s;
    }
    .project-card:hover .card-overlay { opacity: 1; }
    .overlay-links { display: flex; gap: 0.75rem; }
    .overlay-btn {
      padding: 0.7rem 1.5rem; border-radius: 8px; font-size: 0.9rem;
      font-weight: 600; text-decoration: none; font-family: 'DM Sans', sans-serif;
      background: linear-gradient(135deg, #f59e0b, #d97706); color: #0a0a0c;
      transition: all 0.2s;
    }
    .overlay-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(245,158,11,0.3); }
    .overlay-btn.outline {
      background: transparent; border: 1.5px solid rgba(255,255,255,0.2); color: #f1f1f1;
    }
    .overlay-btn.outline:hover { border-color: #f59e0b; color: #f59e0b; box-shadow: none; }
    .featured-badge {
      position: absolute; top: 1rem; right: 1rem; padding: 0.3rem 0.75rem;
      background: #f59e0b; color: #0a0a0c; font-size: 0.75rem; font-weight: 700;
      border-radius: 4px; font-family: 'JetBrains Mono', monospace; z-index: 2;
    }

    .card-body { padding: 1.5rem; }
    .card-category {
      display: inline-block; font-family: 'JetBrains Mono', monospace;
      font-size: 0.75rem; color: #f59e0b; text-transform: uppercase;
      letter-spacing: 0.05em; margin-bottom: 0.5rem;
    }
    .card-title {
      font-family: 'Playfair Display', serif; font-size: 1.25rem;
      color: #f1f1f1; font-weight: 600; margin-bottom: 0.5rem; line-height: 1.3;
    }
    .card-desc {
      color: #71717a; font-size: 0.9rem; line-height: 1.6;
      font-family: 'DM Sans', sans-serif; margin-bottom: 1rem;
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
    }
    .card-tech { display: flex; gap: 0.4rem; flex-wrap: wrap; }
    .tech-tag {
      padding: 0.2rem 0.5rem; border-radius: 4px; font-size: 0.7rem;
      background: rgba(255,255,255,0.04); color: #52525b;
      font-family: 'JetBrains Mono', monospace; border: 1px solid rgba(255,255,255,0.06);
    }

    .empty-state {
      text-align: center; padding: 4rem 2rem; color: #52525b;
      font-family: 'DM Sans', sans-serif;
    }
    .empty-icon { font-size: 3rem; display: block; margin-bottom: 1rem; }
    .empty-state h3 { color: #a1a1aa; font-size: 1.25rem; margin-bottom: 0.5rem; }

    @media (max-width: 768px) {
      .projects-grid { grid-template-columns: 1fr; }
      .project-card.featured { grid-column: span 1; }
    }
  `]
})
export class ProjectsComponent implements OnInit {
  projects: ProjectList[] = [];
  categories: string[] = [];
  activeCategory = '';

  constructor(private projectService: ProjectService) {}

  ngOnInit() { this.loadProjects(); }

  loadProjects() {
    this.projectService.getAll(this.activeCategory || undefined).subscribe({
      next: (projects: ProjectList[]) => {
        this.projects = projects;
        if (!this.categories.length) {
          this.categories = [...new Set(projects.map((p: ProjectList) => p.category).filter(Boolean))] as string[];
        }
      },
      error: () => { this.projects = []; }
    });
  }

  filterCategory(cat: string) {
    this.activeCategory = cat;
    this.loadProjects();
  }
}

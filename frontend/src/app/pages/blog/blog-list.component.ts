import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BlogService } from '../../services/api.service';
import { BlogPostList } from '../../models/models';

@Component({
  selector: 'app-blog-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <section class="blog-hero">
      <div class="hero-bg">
        <div class="grain"></div>
        <div class="glow glow-1"></div>
      </div>
      <div class="hero-inner">
        <span class="section-tag">Blog</span>
        <h1 class="page-title">Thoughts & Insights</h1>
        <p class="page-desc">Writing about development, design, and everything in between.</p>
      </div>
    </section>

    <section class="blog-content">
      <div class="content-inner">
        <!-- Tag filter bar -->
        <div class="filter-bar" *ngIf="allTags.length">
          <button class="tag-btn" [class.active]="!activeTag" (click)="filterByTag('')">All</button>
          <button class="tag-btn" *ngFor="let tag of allTags"
                  [class.active]="activeTag === tag"
                  (click)="filterByTag(tag)">{{ tag }}</button>
        </div>

        <!-- Search -->
        <div class="search-bar">
          <input type="text" [(ngModel)]="searchQuery" (ngModelChange)="loadPosts()"
                 placeholder="Search articles..." class="search-input" />
        </div>

        <!-- Posts grid -->
        <div class="posts-grid" *ngIf="posts.length; else noPosts">
          <article class="post-card" *ngFor="let post of posts; let i = index"
                   [class.featured]="i === 0 && currentPage === 1 && !activeTag">
            <a [routerLink]="['/blog', post.slug]" class="post-link">
              <div class="post-image" *ngIf="post.coverImageUrl">
                <img [src]="post.coverImageUrl" [alt]="post.title" loading="lazy" />
              </div>
              <div class="post-image placeholder-img" *ngIf="!post.coverImageUrl">
                <span class="placeholder-icon">✦</span>
              </div>
              <div class="post-body">
                <div class="post-meta">
                  <time>{{ post.createdAt | date:'MMM d, yyyy' }}</time>
                  <span class="meta-sep">·</span>
                  <span>{{ post.viewCount }} views</span>
                </div>
                <h2 class="post-title">{{ post.title }}</h2>
                <p class="post-excerpt">{{ post.excerpt }}</p>
                <div class="post-tags" *ngIf="post.tags">
                  <span class="tag" *ngFor="let tag of post.tags.split(',')">{{ tag.trim() }}</span>
                </div>
              </div>
            </a>
          </article>
        </div>

        <ng-template #noPosts>
          <div class="empty-state">
            <span class="empty-icon">📝</span>
            <h3>No posts yet</h3>
            <p>Blog posts will appear here once published.</p>
          </div>
        </ng-template>

        <!-- Pagination -->
        <div class="pagination" *ngIf="totalPages > 1">
          <button class="page-btn" [disabled]="currentPage <= 1" (click)="goToPage(currentPage - 1)">← Prev</button>
          <span class="page-info">{{ currentPage }} / {{ totalPages }}</span>
          <button class="page-btn" [disabled]="currentPage >= totalPages" (click)="goToPage(currentPage + 1)">Next →</button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .blog-hero {
      position: relative; padding: 8rem 2rem 4rem; text-align: center;
      background: #0a0a0c; overflow: hidden;
    }
    .hero-bg { position: absolute; inset: 0; }
    .grain {
      position: absolute; inset: 0; opacity: 0.03;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }
    .glow { position: absolute; border-radius: 50%; filter: blur(120px); opacity: 0.12; }
    .glow-1 { width: 500px; height: 500px; background: #f59e0b; top: -200px; left: 50%; transform: translateX(-50%); }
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

    .blog-content { padding: 3rem 2rem 6rem; background: #0a0a0c; }
    .content-inner { max-width: 1080px; margin: 0 auto; }

    .filter-bar {
      display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1.5rem;
      padding-bottom: 1.5rem; border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .tag-btn {
      padding: 0.4rem 1rem; border-radius: 20px; border: 1px solid rgba(255,255,255,0.1);
      background: transparent; color: #71717a; font-size: 0.85rem; cursor: pointer;
      font-family: 'DM Sans', sans-serif; transition: all 0.2s;
    }
    .tag-btn:hover { border-color: #f59e0b; color: #f59e0b; }
    .tag-btn.active { background: #f59e0b; color: #0a0a0c; border-color: #f59e0b; font-weight: 600; }

    .search-bar { margin-bottom: 2rem; }
    .search-input {
      width: 100%; padding: 0.85rem 1.25rem; background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.08); border-radius: 12px;
      color: #f1f1f1; font-size: 0.95rem; font-family: 'DM Sans', sans-serif;
      outline: none; transition: border-color 0.2s; box-sizing: border-box;
    }
    .search-input::placeholder { color: #52525b; }
    .search-input:focus { border-color: rgba(245,158,11,0.4); }

    .posts-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.75rem; }
    .post-card {
      border-radius: 16px; overflow: hidden;
      background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06);
      transition: all 0.3s;
    }
    .post-card:hover { border-color: rgba(245,158,11,0.2); transform: translateY(-4px); }
    .post-card.featured { grid-column: 1 / -1; }
    .post-card.featured .post-link { display: grid; grid-template-columns: 1.2fr 1fr; }
    .post-card.featured .post-image { min-height: 300px; }
    .post-link { text-decoration: none; display: block; height: 100%; }
    .post-image {
      height: 200px; overflow: hidden; background: #111118;
      display: flex; align-items: center; justify-content: center;
    }
    .post-image img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
    .post-card:hover .post-image img { transform: scale(1.05); }
    .placeholder-img { background: linear-gradient(135deg, #1a1a2e, #0f0f1a); }
    .placeholder-icon { font-size: 2.5rem; opacity: 0.2; }
    .post-body { padding: 1.5rem; }
    .post-meta {
      display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.75rem;
      font-size: 0.8rem; color: #52525b; font-family: 'JetBrains Mono', monospace;
    }
    .meta-sep { opacity: 0.4; }
    .post-title {
      font-family: 'Playfair Display', serif; font-size: 1.3rem;
      color: #f1f1f1; font-weight: 600; margin-bottom: 0.5rem; line-height: 1.3;
    }
    .post-card.featured .post-title { font-size: 1.6rem; }
    .post-excerpt {
      color: #71717a; font-size: 0.9rem; line-height: 1.6;
      font-family: 'DM Sans', sans-serif;
      display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
    }
    .post-tags { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 1rem; }
    .tag {
      padding: 0.2rem 0.6rem; border-radius: 4px; font-size: 0.75rem;
      background: rgba(245,158,11,0.08); color: #f59e0b;
      font-family: 'JetBrains Mono', monospace;
    }

    .empty-state {
      text-align: center; padding: 4rem 2rem; color: #52525b;
      font-family: 'DM Sans', sans-serif;
    }
    .empty-icon { font-size: 3rem; display: block; margin-bottom: 1rem; }
    .empty-state h3 { color: #a1a1aa; font-size: 1.25rem; margin-bottom: 0.5rem; }

    .pagination {
      display: flex; align-items: center; justify-content: center;
      gap: 1.5rem; margin-top: 3rem;
    }
    .page-btn {
      padding: 0.6rem 1.25rem; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1);
      background: transparent; color: #a1a1aa; font-size: 0.9rem; cursor: pointer;
      font-family: 'DM Sans', sans-serif; transition: all 0.2s;
    }
    .page-btn:hover:not(:disabled) { border-color: #f59e0b; color: #f59e0b; }
    .page-btn:disabled { opacity: 0.3; cursor: not-allowed; }
    .page-info { color: #52525b; font-family: 'JetBrains Mono', monospace; font-size: 0.85rem; }

    @media (max-width: 768px) {
      .posts-grid { grid-template-columns: 1fr; }
      .post-card.featured .post-link { grid-template-columns: 1fr; }
    }
  `]
})
export class BlogListComponent implements OnInit {
  posts: BlogPostList[] = [];
  allTags: string[] = [];
  activeTag = '';
  searchQuery = '';
  currentPage = 1;
  totalPages = 1;
  pageSize = 6;

  constructor(private blogService: BlogService) {}

  ngOnInit() { this.loadPosts(); }

  loadPosts() {
    this.blogService.getPosts(this.currentPage, this.pageSize, true, this.activeTag || undefined)
      .subscribe({
        next: (res) => {
          this.posts = res.items;
          this.totalPages = Math.ceil(res.totalCount / res.pageSize);
          this.extractTags();
        },
        error: () => { this.posts = []; }
      });
  }

  extractTags() {
    const tags = new Set<string>();
    this.posts.forEach(p => {
      if (p.tags) p.tags.split(',').forEach(t => tags.add(t.trim()));
    });
    this.allTags = [...tags];
  }

  filterByTag(tag: string) {
    this.activeTag = tag;
    this.currentPage = 1;
    this.loadPosts();
  }

  goToPage(page: number) {
    this.currentPage = page;
    this.loadPosts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

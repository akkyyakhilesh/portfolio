import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BlogService } from '../../services/api.service';
import { BlogPost } from '../../models/models';

@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <article class="article-page" *ngIf="post">
      <header class="article-header">
        <div class="header-bg">
          <div class="grain"></div>
          <div class="glow glow-1"></div>
        </div>
        <div class="header-inner">
          <a routerLink="/blog" class="back-link">← Back to Blog</a>
          <div class="article-meta">
            <time>{{ post.createdAt | date:'MMMM d, yyyy' }}</time>
            <span class="meta-sep">·</span>
            <span>{{ post.viewCount }} views</span>
          </div>
          <h1 class="article-title">{{ post.title }}</h1>
          <p class="article-excerpt" *ngIf="post.excerpt">{{ post.excerpt }}</p>
          <div class="article-tags" *ngIf="post.tags">
            <span class="tag" *ngFor="let tag of post.tags.split(',')">{{ tag.trim() }}</span>
          </div>
        </div>
      </header>

      <div class="article-cover" *ngIf="post.coverImageUrl">
        <img [src]="post.coverImageUrl" [alt]="post.title" />
      </div>

      <div class="article-body">
        <div class="body-inner" [innerHTML]="post.content"></div>
      </div>

      <footer class="article-footer">
        <a routerLink="/blog" class="back-link">← Back to all articles</a>
      </footer>
    </article>

    <div class="loading" *ngIf="!post && !error">
      <div class="spinner"></div>
    </div>

    <div class="error-state" *ngIf="error">
      <h2>Post not found</h2>
      <p>The article you're looking for doesn't exist or has been removed.</p>
      <a routerLink="/blog" class="btn btn-outline">Back to Blog</a>
    </div>
  `,
  styles: [`
    .article-page { background: #0a0a0c; min-height: 100vh; }

    .article-header {
      position: relative; padding: 8rem 2rem 4rem; text-align: center; overflow: hidden;
    }
    .header-bg { position: absolute; inset: 0; }
    .grain {
      position: absolute; inset: 0; opacity: 0.03;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }
    .glow { position: absolute; border-radius: 50%; filter: blur(120px); opacity: 0.1; }
    .glow-1 { width: 500px; height: 500px; background: #f59e0b; top: -200px; right: -100px; }
    .header-inner { position: relative; z-index: 1; max-width: 760px; margin: 0 auto; }

    .back-link {
      display: inline-block; color: #52525b; text-decoration: none;
      font-family: 'JetBrains Mono', monospace; font-size: 0.85rem;
      margin-bottom: 2rem; transition: color 0.2s;
    }
    .back-link:hover { color: #f59e0b; }

    .article-meta {
      display: flex; align-items: center; justify-content: center;
      gap: 0.5rem; margin-bottom: 1rem;
      font-size: 0.85rem; color: #52525b; font-family: 'JetBrains Mono', monospace;
    }
    .meta-sep { opacity: 0.4; }
    .article-title {
      font-family: 'Playfair Display', serif; font-size: clamp(2rem, 4vw, 3rem);
      color: #f1f1f1; font-weight: 700; line-height: 1.2; margin-bottom: 1rem;
      letter-spacing: -0.02em;
    }
    .article-excerpt {
      color: #71717a; font-size: 1.15rem; line-height: 1.6;
      font-family: 'DM Sans', sans-serif; max-width: 600px; margin: 0 auto 1.5rem;
    }
    .article-tags { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
    .tag {
      padding: 0.25rem 0.75rem; border-radius: 4px; font-size: 0.8rem;
      background: rgba(245,158,11,0.08); color: #f59e0b;
      font-family: 'JetBrains Mono', monospace;
    }

    .article-cover {
      max-width: 960px; margin: 0 auto; padding: 0 2rem;
    }
    .article-cover img {
      width: 100%; border-radius: 16px; display: block;
      border: 1px solid rgba(255,255,255,0.06);
    }

    .article-body {
      max-width: 720px; margin: 0 auto; padding: 3rem 2rem 4rem;
    }
    .body-inner {
      color: #d4d4d8; font-family: 'DM Sans', sans-serif;
      font-size: 1.05rem; line-height: 1.85;
    }
    :host ::ng-deep .body-inner h2 {
      font-family: 'Playfair Display', serif; font-size: 1.6rem;
      color: #f1f1f1; margin: 2.5rem 0 1rem; font-weight: 600;
    }
    :host ::ng-deep .body-inner h3 {
      font-family: 'DM Sans', sans-serif; font-size: 1.25rem;
      color: #f1f1f1; margin: 2rem 0 0.75rem; font-weight: 600;
    }
    :host ::ng-deep .body-inner p { margin-bottom: 1.5rem; }
    :host ::ng-deep .body-inner a { color: #f59e0b; text-decoration: underline; }
    :host ::ng-deep .body-inner code {
      font-family: 'JetBrains Mono', monospace; font-size: 0.9em;
      background: rgba(255,255,255,0.05); padding: 0.15em 0.4em; border-radius: 4px;
      color: #fbbf24;
    }
    :host ::ng-deep .body-inner pre {
      background: #111118; border: 1px solid rgba(255,255,255,0.06);
      border-radius: 12px; padding: 1.25rem; overflow-x: auto; margin: 1.5rem 0;
    }
    :host ::ng-deep .body-inner pre code { background: none; padding: 0; }
    :host ::ng-deep .body-inner blockquote {
      border-left: 3px solid #f59e0b; padding-left: 1.25rem;
      color: #a1a1aa; font-style: italic; margin: 1.5rem 0;
    }
    :host ::ng-deep .body-inner img {
      max-width: 100%; border-radius: 12px; margin: 1.5rem 0;
    }
    :host ::ng-deep .body-inner ul, :host ::ng-deep .body-inner ol {
      padding-left: 1.5rem; margin-bottom: 1.5rem;
    }
    :host ::ng-deep .body-inner li { margin-bottom: 0.5rem; }

    .article-footer {
      max-width: 720px; margin: 0 auto; padding: 0 2rem 4rem;
      border-top: 1px solid rgba(255,255,255,0.06); padding-top: 2rem;
    }

    .loading {
      display: flex; justify-content: center; padding: 10rem 2rem;
      background: #0a0a0c; min-height: 100vh;
    }
    .spinner {
      width: 40px; height: 40px; border: 3px solid rgba(255,255,255,0.06);
      border-top-color: #f59e0b; border-radius: 50%; animation: spin 0.8s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    .error-state {
      text-align: center; padding: 10rem 2rem; background: #0a0a0c;
      min-height: 100vh; font-family: 'DM Sans', sans-serif;
    }
    .error-state h2 { color: #f1f1f1; font-family: 'Playfair Display', serif;
      font-size: 2rem; margin-bottom: 0.75rem; }
    .error-state p { color: #71717a; margin-bottom: 2rem; }
    .btn-outline {
      display: inline-block; padding: 0.85rem 2rem; border-radius: 10px;
      border: 1.5px solid rgba(255,255,255,0.15); color: #f1f1f1;
      text-decoration: none; font-weight: 600; transition: all 0.2s;
    }
    .btn-outline:hover { border-color: #f59e0b; color: #f59e0b; }
  `]
})
export class BlogDetailComponent implements OnInit {
  post: BlogPost | null = null;
  error = false;

  constructor(private route: ActivatedRoute, private blogService: BlogService) {}

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.blogService.getPostBySlug(slug).subscribe({
        next: (post) => this.post = post,
        error: () => this.error = true
      });
    }
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BlogService } from '../../services/api.service';
import { BlogPostList } from '../../models/models';

@Component({
  selector: 'app-admin-blog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h2 class="page-title">Blog</h2>
        <button class="btn btn-primary" (click)="toggleForm()">
          {{ showForm ? 'Cancel' : '+ New Post' }}
        </button>
      </div>

      <!-- Form -->
      <div class="card form-card" *ngIf="showForm">
        <h3 class="card-title">{{ editing ? 'Edit Post' : 'New Post' }}</h3>
        <div class="form-grid">
          <div class="field full"><label>Title *</label><input [(ngModel)]="form.title" class="input" placeholder="Post title..." /></div>
          <div class="field"><label>Slug</label><input [(ngModel)]="form.slug" class="input" placeholder="auto-generated-from-title" /></div>
          <div class="field"><label>Tags (comma-separated)</label><input [(ngModel)]="form.tags" class="input" placeholder="angular, dotnet, web" /></div>
          <div class="field full"><label>Excerpt</label><textarea [(ngModel)]="form.excerpt" class="input textarea" rows="2" placeholder="Short summary shown on listing..."></textarea></div>
          <div class="field full">
            <label>Content (HTML)</label>
            <textarea [(ngModel)]="form.content" class="input textarea code-area" rows="14" placeholder="<p>Write your post content here. HTML is supported.</p>"></textarea>
          </div>
          <div class="field check-field">
            <label><input type="checkbox" [(ngModel)]="form.isPublished" /> Publish immediately</label>
          </div>
        </div>
        <div class="form-actions">
          <button class="btn btn-primary" (click)="savePost()">{{ editing ? 'Update' : 'Publish' }}</button>
          <label class="btn btn-outline" for="cover-upload" *ngIf="editing">Upload Cover</label>
          <input id="cover-upload" type="file" accept="image/*" (change)="onCover($event)" hidden />
          <button class="btn btn-outline" (click)="cancelEdit()">Cancel</button>
        </div>
      </div>

      <!-- Posts List -->
      <div class="card">
        <div class="loading" *ngIf="loading">Loading...</div>
        <div class="empty-list" *ngIf="!loading && !posts.length">No blog posts yet.</div>
        <div class="post-list" *ngIf="posts.length">
          <div class="post-item" *ngFor="let p of posts">
            <div class="post-cover">
              <img *ngIf="p.coverImageUrl" [src]="p.coverImageUrl" [alt]="p.title" />
              <div *ngIf="!p.coverImageUrl" class="cover-placeholder">✦</div>
            </div>
            <div class="post-info">
              <div class="post-title-row">
                {{ p.title }}
                <span class="badge-pub" [class.draft]="!p.isPublished">
                  {{ p.isPublished ? 'Published' : 'Draft' }}
                </span>
              </div>
              <div class="post-meta">{{ p.createdAt | date:'MMM d, yyyy' }} · {{ p.viewCount }} views · /blog/{{ p.slug }}</div>
              <div class="post-tags" *ngIf="p.tags">
                <span class="tag" *ngFor="let t of p.tags.split(',')">{{ t.trim() }}</span>
              </div>
            </div>
            <div class="post-actions">
              <button class="btn btn-outline btn-sm" (click)="editPost(p)">Edit</button>
              <button class="btn btn-outline btn-sm" (click)="togglePublish(p)">
                {{ p.isPublished ? 'Unpublish' : 'Publish' }}
              </button>
              <button class="btn btn-danger btn-sm" (click)="deletePost(p.id)">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 900px; }
    .page-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; }
    .page-title { font-family: 'Playfair Display', serif; color: #f1f1f1; font-size: 1.8rem; font-weight: 700; }
    .loading, .empty-list { color: #52525b; font-family: 'DM Sans', sans-serif; padding: 1rem 0; }

    .card {
      padding: 1.75rem; background: rgba(255,255,255,0.02);
      border: 1px solid rgba(255,255,255,0.07); border-radius: 14px; margin-bottom: 1.5rem;
    }
    .card-title {
      font-family: 'DM Sans', sans-serif; color: #f1f1f1; font-size: 1rem;
      font-weight: 600; margin-bottom: 1.25rem; padding-bottom: 0.75rem;
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.25rem; }
    .field { display: flex; flex-direction: column; gap: 0.4rem; }
    .field.full { grid-column: 1 / -1; }
    .field.check-field { justify-content: flex-end; }
    .field label { font-size: 0.82rem; color: #a1a1aa; }
    .field label input[type=checkbox] { margin-right: 0.4rem; }
    .input {
      padding: 0.7rem 0.9rem; background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.09); border-radius: 8px;
      color: #f1f1f1; font-size: 0.9rem; font-family: 'DM Sans', sans-serif;
      outline: none; transition: border-color 0.2s;
    }
    .input:focus { border-color: rgba(245,158,11,0.4); }
    .textarea { resize: vertical; }
    .code-area { font-family: 'JetBrains Mono', monospace; font-size: 0.82rem; line-height: 1.6; }
    .form-actions { display: flex; gap: 0.75rem; flex-wrap: wrap; }

    .btn {
      padding: 0.65rem 1.25rem; border-radius: 8px; font-size: 0.875rem;
      font-weight: 600; cursor: pointer; border: none; font-family: 'DM Sans', sans-serif;
      transition: all 0.2s; display: inline-flex; align-items: center;
    }
    .btn-primary { background: linear-gradient(135deg, #f59e0b, #d97706); color: #0a0a0c; }
    .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 4px 16px rgba(245,158,11,0.25); }
    .btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.15); color: #f1f1f1; }
    .btn-outline:hover { border-color: #f59e0b; color: #f59e0b; }
    .btn-danger { background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.2); color: #ef4444; }
    .btn-danger:hover { background: rgba(239,68,68,0.2); }
    .btn-sm { padding: 0.4rem 0.85rem; font-size: 0.8rem; }

    .post-list { display: flex; flex-direction: column; gap: 0.75rem; }
    .post-item {
      display: flex; align-items: flex-start; gap: 1rem;
      padding: 0.85rem 1rem; background: rgba(255,255,255,0.02);
      border: 1px solid rgba(255,255,255,0.06); border-radius: 10px;
      transition: border-color 0.2s;
    }
    .post-item:hover { border-color: rgba(245,158,11,0.15); }
    .post-cover {
      width: 64px; height: 48px; border-radius: 6px; overflow: hidden; flex-shrink: 0;
      background: #111118; display: flex; align-items: center; justify-content: center;
      color: rgba(245,158,11,0.2); font-size: 1.2rem;
    }
    .post-cover img { width: 100%; height: 100%; object-fit: cover; }
    .post-info { flex: 1; min-width: 0; }
    .post-title-row {
      color: #d4d4d8; font-size: 0.9rem; font-weight: 600;
      display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;
    }
    .badge-pub {
      padding: 0.15rem 0.5rem; border-radius: 4px; font-size: 0.7rem;
      background: rgba(16,185,129,0.12); color: #10b981;
      font-family: 'JetBrains Mono', monospace;
    }
    .badge-pub.draft { background: rgba(113,113,122,0.15); color: #71717a; }
    .post-meta { color: #52525b; font-size: 0.78rem; margin-top: 0.15rem; font-family: 'JetBrains Mono', monospace; }
    .post-tags { display: flex; gap: 0.35rem; flex-wrap: wrap; margin-top: 0.4rem; }
    .tag {
      padding: 0.1rem 0.45rem; border-radius: 4px; font-size: 0.7rem;
      background: rgba(245,158,11,0.07); color: #f59e0b;
      font-family: 'JetBrains Mono', monospace;
    }
    .post-actions { display: flex; gap: 0.5rem; flex-wrap: wrap; flex-shrink: 0; }

    @media (max-width: 640px) {
      .form-grid { grid-template-columns: 1fr; }
      .post-item { flex-wrap: wrap; }
      .post-actions { width: 100%; }
    }
  `]
})
export class AdminBlogComponent implements OnInit {
  posts: BlogPostList[] = [];
  loading = true;
  showForm = false;
  editing: number | null = null;

  form: any = {
    title: '', slug: '', excerpt: '', content: '',
    tags: '', isPublished: false
  };

  constructor(private blogService: BlogService) {}

  ngOnInit() { this.load(); }

  load() {
    this.blogService.getPosts(1, 100, false).subscribe({
      next: (res) => { this.posts = res.items; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  toggleForm() {
    this.showForm = !this.showForm;
    if (!this.showForm) this.cancelEdit();
  }

  savePost() {
    if (!this.form.title) return;
    if (!this.form.slug) {
      this.form.slug = this.form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }
    if (this.editing) {
      this.blogService.updatePost(this.editing, this.form).subscribe({ next: () => { this.load(); this.cancelEdit(); } });
    } else {
      this.blogService.createPost(this.form).subscribe({ next: () => { this.load(); this.cancelEdit(); } });
    }
  }

  editPost(p: BlogPostList) {
    this.editing = p.id;
    this.blogService.getPostBySlug(p.slug).subscribe({
      next: (post) => {
        this.form = { title: post.title, slug: post.slug, excerpt: post.excerpt || '', content: post.content, tags: post.tags || '', isPublished: post.isPublished };
        this.showForm = true;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  togglePublish(p: BlogPostList) {
    this.blogService.updatePost(p.id, { isPublished: !p.isPublished }).subscribe({ next: () => this.load() });
  }

  cancelEdit() {
    this.editing = null;
    this.showForm = false;
    this.form = { title: '', slug: '', excerpt: '', content: '', tags: '', isPublished: false };
  }

  deletePost(id: number) {
    if (!confirm('Delete this post?')) return;
    this.blogService.deletePost(id).subscribe({ next: () => this.load() });
  }

  onCover(e: Event) {
    if (!this.editing) return;
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.blogService.uploadCover(this.editing, file).subscribe({ next: () => this.load() });
  }
}

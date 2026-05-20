import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProjectService } from '../../services/api.service';
import { Project, ProjectList } from '../../models/models';

@Component({
  selector: 'app-admin-projects',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h2 class="page-title">Projects</h2>
        <button class="btn btn-primary" (click)="showForm = !showForm">
          {{ showForm ? 'Cancel' : '+ New Project' }}
        </button>
      </div>

      <!-- Add / Edit Form -->
      <div class="card form-card" *ngIf="showForm">
        <h3 class="card-title">{{ editing ? 'Edit Project' : 'New Project' }}</h3>
        <div class="form-grid">
          <div class="field full"><label>Title *</label><input [(ngModel)]="form.title" class="input" placeholder="My Awesome Project" /></div>
          <div class="field full"><label>Short Description</label><textarea [(ngModel)]="form.description" class="input textarea" rows="2" placeholder="One-liner description"></textarea></div>
          <div class="field full"><label>Long Description</label><textarea [(ngModel)]="form.longDescription" class="input textarea" rows="4" placeholder="Full description with details..."></textarea></div>
          <div class="field"><label>Category</label><input [(ngModel)]="form.category" class="input" placeholder="Web, Mobile, etc." /></div>
          <div class="field"><label>Technologies (comma-separated)</label><input [(ngModel)]="form.technologies" class="input" placeholder="Angular, .NET, SQL Server" /></div>
          <div class="field"><label>Live URL</label><input [(ngModel)]="form.liveUrl" class="input" placeholder="https://..." /></div>
          <div class="field"><label>GitHub URL</label><input [(ngModel)]="form.gitHubUrl" class="input" placeholder="https://github.com/..." /></div>
          <div class="field"><label>Sort Order</label><input [(ngModel)]="form.sortOrder" class="input" type="number" placeholder="0" /></div>
          <div class="field check-field">
            <label><input type="checkbox" [(ngModel)]="form.isFeatured" /> Featured project</label>
          </div>
        </div>
        <div class="form-actions">
          <button class="btn btn-primary" (click)="saveProject()">{{ editing ? 'Update' : 'Create' }} Project</button>
          <button class="btn btn-outline" (click)="cancelEdit()">Cancel</button>
        </div>
      </div>

      <!-- Projects List -->
      <div class="card">
        <div class="loading" *ngIf="loading">Loading...</div>
        <div class="empty-list" *ngIf="!loading && !projects.length">No projects yet. Add one above.</div>
        <div class="project-list" *ngIf="projects.length">
          <div class="project-item" *ngFor="let p of projects">
            <div class="project-thumb">
              <img *ngIf="p.imageUrl" [src]="p.imageUrl" [alt]="p.title" />
              <div *ngIf="!p.imageUrl" class="thumb-placeholder">{{ p.title.charAt(0) }}</div>
            </div>
            <div class="project-info">
              <div class="project-name">
                {{ p.title }}
                <span class="badge-featured" *ngIf="p.isFeatured">Featured</span>
              </div>
              <div class="project-meta">{{ p.category }} · {{ p.technologies }}</div>
            </div>
            <div class="project-actions">
              <label class="btn btn-outline btn-sm" [for]="'img-' + p.id">Upload Image</label>
              <input [id]="'img-' + p.id" type="file" accept="image/*" (change)="onImage($event, p.id)" hidden />
              <button class="btn btn-outline btn-sm" (click)="editProject(p)">Edit</button>
              <button class="btn btn-danger btn-sm" (click)="deleteProject(p.id)">Delete</button>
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
    .form-actions { display: flex; gap: 0.75rem; }

    .btn {
      padding: 0.65rem 1.25rem; border-radius: 8px; font-size: 0.875rem;
      font-weight: 600; cursor: pointer; border: none; font-family: 'DM Sans', sans-serif;
      transition: all 0.2s; text-decoration: none; display: inline-flex; align-items: center;
    }
    .btn-primary { background: linear-gradient(135deg, #f59e0b, #d97706); color: #0a0a0c; }
    .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 4px 16px rgba(245,158,11,0.25); }
    .btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.15); color: #f1f1f1; }
    .btn-outline:hover { border-color: #f59e0b; color: #f59e0b; }
    .btn-danger { background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.2); color: #ef4444; }
    .btn-danger:hover { background: rgba(239,68,68,0.2); }
    .btn-sm { padding: 0.4rem 0.85rem; font-size: 0.8rem; }

    .project-list { display: flex; flex-direction: column; gap: 0.75rem; }
    .project-item {
      display: flex; align-items: center; gap: 1rem;
      padding: 0.85rem 1rem; background: rgba(255,255,255,0.02);
      border: 1px solid rgba(255,255,255,0.06); border-radius: 10px;
      transition: border-color 0.2s;
    }
    .project-item:hover { border-color: rgba(245,158,11,0.15); }
    .project-thumb {
      width: 56px; height: 56px; border-radius: 8px; overflow: hidden; flex-shrink: 0;
      background: linear-gradient(135deg, #1a1a2e, #0f0f1a);
      display: flex; align-items: center; justify-content: center;
      color: rgba(245,158,11,0.3); font-size: 1.5rem; font-family: 'Playfair Display', serif;
    }
    .project-thumb img { width: 100%; height: 100%; object-fit: cover; }
    .project-info { flex: 1; min-width: 0; }
    .project-name { color: #d4d4d8; font-size: 0.9rem; font-weight: 600; display: flex; align-items: center; gap: 0.5rem; }
    .badge-featured {
      padding: 0.15rem 0.5rem; border-radius: 4px; font-size: 0.7rem;
      background: rgba(245,158,11,0.15); color: #f59e0b;
      font-family: 'JetBrains Mono', monospace;
    }
    .project-meta { color: #52525b; font-size: 0.78rem; margin-top: 0.15rem;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .project-actions { display: flex; gap: 0.5rem; flex-wrap: wrap; }

    @media (max-width: 640px) {
      .form-grid { grid-template-columns: 1fr; }
      .project-item { flex-wrap: wrap; }
      .project-actions { width: 100%; }
    }
  `]
})
export class AdminProjectsComponent implements OnInit {
  projects: ProjectList[] = [];
  loading = true;
  showForm = false;
  editing: number | null = null;

  form: any = {
    title: '', description: '', longDescription: '',
    category: '', technologies: '', liveUrl: '', gitHubUrl: '',
    isFeatured: false, sortOrder: 0
  };

  constructor(private projectService: ProjectService) {}

  ngOnInit() { this.load(); }

  load() {
    this.projectService.getAll().subscribe({
      next: (p) => { this.projects = p; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  saveProject() {
    if (!this.form.title) return;
    if (this.editing) {
      this.projectService.update(this.editing, this.form).subscribe({
        next: () => { this.load(); this.cancelEdit(); }
      });
    } else {
      this.projectService.create(this.form).subscribe({
        next: () => { this.load(); this.cancelEdit(); }
      });
    }
  }

  editProject(p: ProjectList) {
    this.editing = p.id;
    this.form = { ...p, longDescription: '', liveUrl: (p as any).liveUrl || '', gitHubUrl: (p as any).gitHubUrl || '' };
    this.showForm = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelEdit() {
    this.editing = null;
    this.showForm = false;
    this.form = { title: '', description: '', longDescription: '', category: '', technologies: '', liveUrl: '', gitHubUrl: '', isFeatured: false, sortOrder: 0 };
  }

  deleteProject(id: number) {
    if (!confirm('Delete this project?')) return;
    this.projectService.delete(id).subscribe({ next: () => this.load() });
  }

  onImage(e: Event, id: number) {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.projectService.uploadImage(id, file).subscribe({ next: () => this.load() });
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GalleryService } from '../../services/api.service';
import { GalleryPhoto } from '../../models/models';

@Component({
  selector: 'app-admin-gallery',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h2 class="page-title">Gallery</h2>
        <label class="btn btn-primary" for="photo-upload">+ Upload Photo</label>
        <input id="photo-upload" type="file" accept="image/*" multiple (change)="onUpload($event)" hidden />
      </div>

      <!-- Upload Meta Form -->
      <div class="card upload-meta" *ngIf="pendingFiles.length">
        <h3 class="card-title">Upload Details ({{ pendingFiles.length }} file{{ pendingFiles.length > 1 ? 's' : '' }})</h3>
        <div class="form-grid">
          <div class="field"><label>Title (optional)</label><input [(ngModel)]="uploadMeta.title" class="input" placeholder="Photo title" /></div>
          <div class="field"><label>Category (optional)</label><input [(ngModel)]="uploadMeta.category" class="input" placeholder="Travel, Nature, etc." /></div>
          <div class="field full"><label>Description (optional)</label><input [(ngModel)]="uploadMeta.description" class="input" placeholder="Caption for the photo" /></div>
        </div>
        <div class="form-actions">
          <button class="btn btn-primary" (click)="uploadAll()" [disabled]="uploading">
            {{ uploading ? 'Uploading...' : 'Upload' }}
          </button>
          <button class="btn btn-outline" (click)="cancelUpload()">Cancel</button>
        </div>
      </div>

      <!-- Gallery Grid -->
      <div class="card">
        <div class="loading" *ngIf="loading">Loading...</div>
        <div class="empty-list" *ngIf="!loading && !photos.length">No photos uploaded yet.</div>
        <div class="gallery-grid" *ngIf="photos.length">
          <div class="gallery-item" *ngFor="let photo of photos">
            <img [src]="photo.imageUrl" [alt]="photo.title || 'Photo'" loading="lazy" />
            <div class="item-overlay">
              <span class="item-title">{{ photo.title || 'Untitled' }}</span>
              <span class="item-cat" *ngIf="photo.category">{{ photo.category }}</span>
              <button class="btn-del" (click)="deletePhoto(photo.id)">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 1000px; }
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
    .field label { font-size: 0.82rem; color: #a1a1aa; }
    .input {
      padding: 0.7rem 0.9rem; background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.09); border-radius: 8px;
      color: #f1f1f1; font-size: 0.9rem; font-family: 'DM Sans', sans-serif;
      outline: none; transition: border-color 0.2s;
    }
    .input:focus { border-color: rgba(245,158,11,0.4); }
    .form-actions { display: flex; gap: 0.75rem; }

    .btn {
      padding: 0.65rem 1.25rem; border-radius: 8px; font-size: 0.875rem;
      font-weight: 600; cursor: pointer; border: none; font-family: 'DM Sans', sans-serif;
      transition: all 0.2s; display: inline-flex; align-items: center;
    }
    .btn-primary { background: linear-gradient(135deg, #f59e0b, #d97706); color: #0a0a0c; }
    .btn-primary:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 4px 16px rgba(245,158,11,0.25); }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.15); color: #f1f1f1; }
    .btn-outline:hover { border-color: #f59e0b; color: #f59e0b; }

    .gallery-grid { columns: 3; column-gap: 1rem; }
    .gallery-item {
      break-inside: avoid; margin-bottom: 1rem; position: relative;
      border-radius: 10px; overflow: hidden; cursor: pointer;
      border: 1px solid rgba(255,255,255,0.04);
    }
    .gallery-item img { width: 100%; display: block; transition: transform 0.4s; }
    .gallery-item:hover img { transform: scale(1.04); }
    .item-overlay {
      position: absolute; inset: 0; background: rgba(0,0,0,0.7);
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      gap: 0.4rem; opacity: 0; transition: opacity 0.25s;
    }
    .gallery-item:hover .item-overlay { opacity: 1; }
    .item-title { color: #f1f1f1; font-size: 0.85rem; font-weight: 600; text-align: center; padding: 0 0.5rem; }
    .item-cat { color: #f59e0b; font-size: 0.75rem; font-family: 'JetBrains Mono', monospace; }
    .btn-del {
      padding: 0.35rem 0.85rem; border-radius: 6px; font-size: 0.78rem;
      background: rgba(239,68,68,0.2); border: 1px solid rgba(239,68,68,0.3);
      color: #ef4444; cursor: pointer; font-family: 'DM Sans', sans-serif;
      transition: background 0.2s; margin-top: 0.25rem;
    }
    .btn-del:hover { background: rgba(239,68,68,0.4); }

    @media (max-width: 768px) { .gallery-grid { columns: 2; } }
    @media (max-width: 480px) { .gallery-grid { columns: 1; } .form-grid { grid-template-columns: 1fr; } }
  `]
})
export class AdminGalleryComponent implements OnInit {
  photos: GalleryPhoto[] = [];
  loading = true;
  pendingFiles: File[] = [];
  uploading = false;
  uploadMeta = { title: '', category: '', description: '' };

  constructor(private galleryService: GalleryService) {}

  ngOnInit() { this.load(); }

  load() {
    this.galleryService.getAll().subscribe({
      next: (p) => { this.photos = p; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  onUpload(e: Event) {
    const files = (e.target as HTMLInputElement).files;
    if (!files?.length) return;
    this.pendingFiles = Array.from(files);
  }

  uploadAll() {
    if (!this.pendingFiles.length) return;
    this.uploading = true;
    let done = 0;
    this.pendingFiles.forEach((file, i) => {
      this.galleryService.upload(file, { ...this.uploadMeta, sortOrder: i }).subscribe({
        next: () => {
          done++;
          if (done === this.pendingFiles.length) {
            this.uploading = false;
            this.pendingFiles = [];
            this.uploadMeta = { title: '', category: '', description: '' };
            this.load();
          }
        },
        error: () => {
          done++;
          this.uploading = false;
        }
      });
    });
  }

  cancelUpload() {
    this.pendingFiles = [];
    this.uploadMeta = { title: '', category: '', description: '' };
  }

  deletePhoto(id: number) {
    if (!confirm('Delete this photo?')) return;
    this.galleryService.delete(id).subscribe({ next: () => this.load() });
  }
}

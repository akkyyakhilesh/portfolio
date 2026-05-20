import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GalleryService } from '../../services/api.service';
import { GalleryPhoto } from '../../models/models';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="gallery-hero">
      <div class="hero-bg">
        <div class="grain"></div>
        <div class="glow glow-1"></div>
      </div>
      <div class="hero-inner">
        <span class="section-tag">Gallery</span>
        <h1 class="page-title">Photo Gallery</h1>
        <p class="page-desc">Moments captured through my lens.</p>
      </div>
    </section>

    <section class="gallery-content">
      <div class="content-inner">
        <!-- Category filters -->
        <div class="filter-bar" *ngIf="categories.length">
          <button class="filter-btn" [class.active]="!activeCategory" (click)="filterCategory('')">All</button>
          <button class="filter-btn" *ngFor="let cat of categories"
                  [class.active]="activeCategory === cat"
                  (click)="filterCategory(cat)">{{ cat }}</button>
        </div>

        <!-- Masonry-ish gallery grid -->
        <div class="gallery-grid" *ngIf="photos.length; else noPhotos">
          <div class="gallery-item" *ngFor="let photo of photos; let i = index"
               (click)="openLightbox(i)">
            <img [src]="photo.imageUrl" [alt]="photo.title || 'Gallery photo'" loading="lazy" />
            <div class="item-overlay">
              <h4 *ngIf="photo.title">{{ photo.title }}</h4>
              <p *ngIf="photo.description">{{ photo.description }}</p>
            </div>
          </div>
        </div>

        <ng-template #noPhotos>
          <div class="empty-state">
            <span class="empty-icon">📸</span>
            <h3>No photos yet</h3>
            <p>Photos will appear here once uploaded.</p>
          </div>
        </ng-template>
      </div>
    </section>

    <!-- Lightbox -->
    <div class="lightbox" *ngIf="lightboxOpen" (click)="closeLightbox()">
      <button class="lb-close" (click)="closeLightbox()">✕</button>
      <button class="lb-nav lb-prev" (click)="prevPhoto($event)">‹</button>
      <button class="lb-nav lb-next" (click)="nextPhoto($event)">›</button>
      <div class="lb-content" (click)="$event.stopPropagation()">
        <img [src]="photos[lightboxIndex].imageUrl"
             [alt]="photos[lightboxIndex].title || 'Photo'" />
        <div class="lb-info" *ngIf="photos[lightboxIndex].title || photos[lightboxIndex].description">
          <h3 *ngIf="photos[lightboxIndex].title">{{ photos[lightboxIndex].title }}</h3>
          <p *ngIf="photos[lightboxIndex].description">{{ photos[lightboxIndex].description }}</p>
        </div>
      </div>
      <div class="lb-counter">{{ lightboxIndex + 1 }} / {{ photos.length }}</div>
    </div>
  `,
  styles: [`
    .gallery-hero {
      position: relative; padding: 8rem 2rem 4rem; text-align: center;
      background: #0a0a0c; overflow: hidden;
    }
    .hero-bg { position: absolute; inset: 0; }
    .grain {
      position: absolute; inset: 0; opacity: 0.03;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }
    .glow { position: absolute; border-radius: 50%; filter: blur(120px); opacity: 0.12; }
    .glow-1 { width: 500px; height: 500px; background: #8b5cf6; top: -200px; left: 50%; transform: translateX(-50%); }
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

    .gallery-content { padding: 3rem 2rem 6rem; background: #0a0a0c; }
    .content-inner { max-width: 1280px; margin: 0 auto; }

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

    .gallery-grid {
      columns: 3; column-gap: 1.25rem;
    }
    .gallery-item {
      break-inside: avoid; margin-bottom: 1.25rem; border-radius: 12px;
      overflow: hidden; position: relative; cursor: pointer;
      border: 1px solid rgba(255,255,255,0.04);
      transition: all 0.3s;
    }
    .gallery-item:hover { border-color: rgba(245,158,11,0.2);
      box-shadow: 0 12px 40px rgba(0,0,0,0.3); transform: translateY(-2px); }
    .gallery-item img { width: 100%; display: block; transition: transform 0.5s; }
    .gallery-item:hover img { transform: scale(1.03); }
    .item-overlay {
      position: absolute; bottom: 0; left: 0; right: 0;
      padding: 1.5rem; background: linear-gradient(transparent, rgba(10,10,12,0.9));
      opacity: 0; transition: opacity 0.3s; transform: translateY(10px);
    }
    .gallery-item:hover .item-overlay { opacity: 1; transform: translateY(0); }
    .item-overlay h4 {
      color: #f1f1f1; font-family: 'DM Sans', sans-serif;
      font-size: 1rem; margin-bottom: 0.25rem;
    }
    .item-overlay p {
      color: #a1a1aa; font-size: 0.85rem;
      font-family: 'DM Sans', sans-serif; line-height: 1.4;
    }

    /* Lightbox */
    .lightbox {
      position: fixed; inset: 0; z-index: 9999;
      background: rgba(0,0,0,0.95); display: flex;
      align-items: center; justify-content: center;
      animation: fadeIn 0.2s ease;
    }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    .lb-close {
      position: absolute; top: 1.5rem; right: 1.5rem;
      background: none; border: none; color: #f1f1f1;
      font-size: 1.5rem; cursor: pointer; z-index: 10;
      width: 44px; height: 44px; display: flex; align-items: center; justify-content: center;
      border-radius: 50%; transition: background 0.2s;
    }
    .lb-close:hover { background: rgba(255,255,255,0.1); }
    .lb-nav {
      position: absolute; top: 50%; transform: translateY(-50%);
      background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
      color: #f1f1f1; font-size: 2rem; cursor: pointer; z-index: 10;
      width: 50px; height: 50px; display: flex; align-items: center; justify-content: center;
      border-radius: 50%; transition: all 0.2s;
    }
    .lb-nav:hover { background: rgba(245,158,11,0.2); border-color: #f59e0b; }
    .lb-prev { left: 1.5rem; }
    .lb-next { right: 1.5rem; }
    .lb-content { max-width: 90vw; max-height: 85vh; text-align: center; }
    .lb-content img {
      max-width: 100%; max-height: 75vh; border-radius: 8px;
      object-fit: contain; display: block; margin: 0 auto;
    }
    .lb-info { margin-top: 1rem; }
    .lb-info h3 { color: #f1f1f1; font-family: 'DM Sans', sans-serif; font-size: 1.1rem; margin-bottom: 0.25rem; }
    .lb-info p { color: #71717a; font-size: 0.9rem; font-family: 'DM Sans', sans-serif; }
    .lb-counter {
      position: absolute; bottom: 1.5rem; left: 50%; transform: translateX(-50%);
      color: #52525b; font-family: 'JetBrains Mono', monospace; font-size: 0.8rem;
    }

    .empty-state {
      text-align: center; padding: 4rem 2rem; color: #52525b;
      font-family: 'DM Sans', sans-serif;
    }
    .empty-icon { font-size: 3rem; display: block; margin-bottom: 1rem; }
    .empty-state h3 { color: #a1a1aa; font-size: 1.25rem; margin-bottom: 0.5rem; }

    @media (max-width: 1024px) { .gallery-grid { columns: 2; } }
    @media (max-width: 600px) { .gallery-grid { columns: 1; } }
  `]
})
export class GalleryComponent implements OnInit {
  photos: GalleryPhoto[] = [];
  categories: string[] = [];
  activeCategory = '';
  lightboxOpen = false;
  lightboxIndex = 0;

  constructor(private galleryService: GalleryService) {}

  ngOnInit() { this.loadPhotos(); }

  loadPhotos() {
    this.galleryService.getAll(this.activeCategory || undefined).subscribe({
      next: (photos: GalleryPhoto[]) => {
        this.photos = photos;
        if (!this.categories.length) {
          this.categories = [...new Set(photos.map((p: GalleryPhoto) => p.category).filter(Boolean))] as string[];
        }
      },
      error: () => { this.photos = []; }
    });
  }

  filterCategory(cat: string) {
    this.activeCategory = cat;
    this.loadPhotos();
  }

  openLightbox(index: number) {
    this.lightboxIndex = index;
    this.lightboxOpen = true;
    document.body.style.overflow = 'hidden';
  }

  closeLightbox() {
    this.lightboxOpen = false;
    document.body.style.overflow = '';
  }

  prevPhoto(e: Event) {
    e.stopPropagation();
    this.lightboxIndex = this.lightboxIndex > 0 ? this.lightboxIndex - 1 : this.photos.length - 1;
  }

  nextPhoto(e: Event) {
    e.stopPropagation();
    this.lightboxIndex = this.lightboxIndex < this.photos.length - 1 ? this.lightboxIndex + 1 : 0;
  }

  @HostListener('document:keydown', ['$event'])
  onKeyDown(e: KeyboardEvent) {
    if (!this.lightboxOpen) return;
    if (e.key === 'Escape') this.closeLightbox();
    if (e.key === 'ArrowLeft') this.prevPhoto(e);
    if (e.key === 'ArrowRight') this.nextPhoto(e);
  }
}

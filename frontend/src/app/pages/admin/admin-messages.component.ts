import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService } from '../../services/api.service';
import { ContactMessage } from '../../models/models';

@Component({
  selector: 'app-admin-messages',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h2 class="page-title">Messages</h2>
        <span class="unread-badge" *ngIf="unreadCount">{{ unreadCount }} unread</span>
      </div>

      <div class="card">
        <div class="loading" *ngIf="loading">Loading...</div>
        <div class="empty-list" *ngIf="!loading && !messages.length">No messages yet.</div>

        <div class="message-list" *ngIf="messages.length">
          <div class="message-item" *ngFor="let m of messages"
               [class.unread]="!m.isRead" (click)="expand(m)">
            <div class="msg-header">
              <div class="msg-sender">
                <span class="msg-dot" [class.unread]="!m.isRead"></span>
                <strong>{{ m.name }}</strong>
                <span class="msg-email">{{ m.email }}</span>
              </div>
              <div class="msg-date">{{ m.createdAt | date:'MMM d, yyyy · h:mm a' }}</div>
            </div>
            <div class="msg-subject">{{ m.subject }}</div>
            <div class="msg-body" *ngIf="expanded === m.id">{{ m.message }}</div>
            <div class="msg-actions" *ngIf="expanded === m.id" (click)="$event.stopPropagation()">
              <button class="btn btn-outline btn-sm" *ngIf="!m.isRead" (click)="markRead(m)">Mark as Read</button>
              <a class="btn btn-outline btn-sm" [href]="'mailto:' + m.email + '?subject=Re: ' + m.subject">Reply by Email</a>
              <button class="btn btn-danger btn-sm" (click)="deleteMsg(m.id)">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 800px; }
    .page-header { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem; }
    .page-title { font-family: 'Playfair Display', serif; color: #f1f1f1; font-size: 1.8rem; font-weight: 700; }
    .unread-badge {
      padding: 0.2rem 0.65rem; border-radius: 20px; font-size: 0.78rem;
      background: rgba(245,158,11,0.15); color: #f59e0b;
      font-family: 'JetBrains Mono', monospace; font-weight: 600;
    }
    .loading, .empty-list { color: #52525b; font-family: 'DM Sans', sans-serif; padding: 1rem 0; }

    .card {
      padding: 1.75rem; background: rgba(255,255,255,0.02);
      border: 1px solid rgba(255,255,255,0.07); border-radius: 14px;
    }

    .message-list { display: flex; flex-direction: column; gap: 0.5rem; }
    .message-item {
      padding: 1rem 1.25rem; background: rgba(255,255,255,0.02);
      border: 1px solid rgba(255,255,255,0.06); border-radius: 10px;
      cursor: pointer; transition: all 0.2s;
    }
    .message-item:hover { border-color: rgba(245,158,11,0.15); }
    .message-item.unread { border-color: rgba(245,158,11,0.2); background: rgba(245,158,11,0.03); }

    .msg-header { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 0.35rem; flex-wrap: wrap; }
    .msg-sender { display: flex; align-items: center; gap: 0.6rem; }
    .msg-dot {
      width: 8px; height: 8px; border-radius: 50%;
      background: rgba(255,255,255,0.1); flex-shrink: 0;
    }
    .msg-dot.unread { background: #f59e0b; }
    .msg-sender strong { color: #f1f1f1; font-size: 0.9rem; font-family: 'DM Sans', sans-serif; }
    .msg-email { color: #52525b; font-size: 0.82rem; font-family: 'JetBrains Mono', monospace; }
    .msg-date { color: #3f3f46; font-size: 0.78rem; font-family: 'JetBrains Mono', monospace; white-space: nowrap; }
    .msg-subject { color: #a1a1aa; font-size: 0.87rem; font-family: 'DM Sans', sans-serif; }

    .msg-body {
      margin-top: 0.75rem; padding: 1rem; border-radius: 8px;
      background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05);
      color: #d4d4d8; font-size: 0.9rem; line-height: 1.65;
      font-family: 'DM Sans', sans-serif; white-space: pre-wrap;
    }
    .msg-actions { display: flex; gap: 0.5rem; margin-top: 0.75rem; flex-wrap: wrap; }

    .btn {
      padding: 0.55rem 1rem; border-radius: 8px; font-size: 0.82rem;
      font-weight: 600; cursor: pointer; border: none; font-family: 'DM Sans', sans-serif;
      transition: all 0.2s; text-decoration: none; display: inline-flex; align-items: center;
    }
    .btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.15); color: #f1f1f1; }
    .btn-outline:hover { border-color: #f59e0b; color: #f59e0b; }
    .btn-danger { background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.2); color: #ef4444; }
    .btn-danger:hover { background: rgba(239,68,68,0.2); }
    .btn-sm { padding: 0.4rem 0.85rem; font-size: 0.78rem; }
  `]
})
export class AdminMessagesComponent implements OnInit {
  messages: ContactMessage[] = [];
  loading = true;
  expanded: number | null = null;

  get unreadCount() { return this.messages.filter(m => !m.isRead).length; }

  constructor(private contactService: ContactService) {}

  ngOnInit() { this.load(); }

  load() {
    this.contactService.getAll().subscribe({
      next: (msgs) => {
        this.messages = msgs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  expand(m: ContactMessage) {
    this.expanded = this.expanded === m.id ? null : m.id;
    if (!m.isRead && this.expanded === m.id) this.markRead(m);
  }

  markRead(m: ContactMessage) {
    this.contactService.markRead(m.id).subscribe({ next: () => m.isRead = true });
  }

  deleteMsg(id: number) {
    if (!confirm('Delete this message?')) return;
    this.contactService.delete(id).subscribe({ next: () => this.load() });
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../services/api.service';
import { Profile, Skill, Experience, Education } from '../../models/models';

@Component({
  selector: 'app-admin-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h2 class="page-title">Profile</h2>
      </div>

      <div *ngIf="loading" class="loading">Loading...</div>

      <div *ngIf="!loading && profile" class="sections">

        <!-- Avatar -->
        <div class="card">
          <h3 class="card-title">Profile Photo</h3>
          <div class="avatar-row">
            <div class="avatar-preview">
              <img *ngIf="profile.profileImageUrl" [src]="profile.profileImageUrl" alt="avatar" />
              <div *ngIf="!profile.profileImageUrl" class="avatar-placeholder">
                {{ getInitials() }}
              </div>
            </div>
            <div>
              <input type="file" accept="image/*" (change)="onAvatarFile($event)" id="avatar-upload" hidden />
              <label for="avatar-upload" class="btn btn-outline">Upload Photo</label>
              <p class="hint">JPG, PNG, WebP. Max 5MB.</p>
            </div>
          </div>
        </div>

        <!-- Basic Info -->
        <div class="card">
          <h3 class="card-title">Basic Info</h3>
          <div class="form-grid">
            <div class="field">
              <label>Full Name</label>
              <input [(ngModel)]="profile.fullName" class="input" placeholder="John Doe" />
            </div>
            <div class="field">
              <label>Title / Role</label>
              <input [(ngModel)]="profile.title" class="input" placeholder="Full Stack Developer" />
            </div>
            <div class="field full">
              <label>Bio</label>
              <textarea [(ngModel)]="profile.bio" class="input textarea" rows="4" placeholder="A short bio about yourself..."></textarea>
            </div>
            <div class="field">
              <label>Email</label>
              <input [(ngModel)]="profile.email" class="input" type="email" placeholder="you@email.com" />
            </div>
            <div class="field">
              <label>Phone</label>
              <input [(ngModel)]="profile.phone" class="input" placeholder="+1 234 567 890" />
            </div>
            <div class="field">
              <label>Location</label>
              <input [(ngModel)]="profile.location" class="input" placeholder="City, Country" />
            </div>
          </div>
        </div>

        <!-- Social Links -->
        <div class="card">
          <h3 class="card-title">Social Links</h3>
          <div class="form-grid">
            <div class="field">
              <label>GitHub URL</label>
              <input [(ngModel)]="profile.gitHubUrl" class="input" placeholder="https://github.com/..." />
            </div>
            <div class="field">
              <label>LinkedIn URL</label>
              <input [(ngModel)]="profile.linkedInUrl" class="input" placeholder="https://linkedin.com/in/..." />
            </div>
            <div class="field">
              <label>Twitter URL</label>
              <input [(ngModel)]="profile.twitterUrl" class="input" placeholder="https://twitter.com/..." />
            </div>
            <div class="field">
              <label>Website URL</label>
              <input [(ngModel)]="profile.websiteUrl" class="input" placeholder="https://yoursite.com" />
            </div>
          </div>
          <div class="save-row">
            <span class="save-msg" *ngIf="saveMsg">{{ saveMsg }}</span>
            <button class="btn btn-primary" (click)="saveProfile()">Save Profile</button>
          </div>
        </div>

        <!-- Skills -->
        <div class="card">
          <h3 class="card-title">Skills</h3>
          <div class="list-items">
            <div class="list-item" *ngFor="let skill of profile.skills">
              <div class="item-info">
                <span class="item-name">{{ skill.name }}</span>
                <span class="item-meta">{{ skill.category }} · {{ skill.proficiency }}%</span>
              </div>
              <button class="btn-del" (click)="deleteSkill(skill.id)" title="Delete">✕</button>
            </div>
            <div class="empty-list" *ngIf="!profile.skills.length">No skills added yet.</div>
          </div>
          <div class="add-form">
            <h4>Add Skill</h4>
            <div class="form-row">
              <input [(ngModel)]="newSkill.name" class="input" placeholder="Skill name" />
              <input [(ngModel)]="newSkill.category" class="input" placeholder="Category (e.g. Frontend)" />
              <input [(ngModel)]="newSkill.proficiency" class="input" type="number" min="0" max="100" placeholder="Proficiency %" />
              <button class="btn btn-primary" (click)="addSkill()">Add</button>
            </div>
          </div>
        </div>

        <!-- Experience -->
        <div class="card">
          <h3 class="card-title">Experience</h3>
          <div class="list-items">
            <div class="list-item" *ngFor="let exp of profile.experiences">
              <div class="item-info">
                <span class="item-name">{{ exp.position }} at {{ exp.company }}</span>
                <span class="item-meta">{{ exp.startDate | date:'MMM yyyy' }} — {{ exp.isCurrent ? 'Present' : (exp.endDate | date:'MMM yyyy') }}</span>
              </div>
              <button class="btn-del" (click)="deleteExperience(exp.id)">✕</button>
            </div>
            <div class="empty-list" *ngIf="!profile.experiences.length">No experience added yet.</div>
          </div>
          <div class="add-form">
            <h4>Add Experience</h4>
            <div class="form-grid sm">
              <div class="field"><label>Position</label><input [(ngModel)]="newExp.position" class="input" placeholder="Software Engineer" /></div>
              <div class="field"><label>Company</label><input [(ngModel)]="newExp.company" class="input" placeholder="Acme Corp" /></div>
              <div class="field"><label>Location</label><input [(ngModel)]="newExp.location" class="input" placeholder="Remote / City" /></div>
              <div class="field"><label>Start Date</label><input [(ngModel)]="newExp.startDate" class="input" type="date" /></div>
              <div class="field"><label>End Date</label><input [(ngModel)]="newExp.endDate" class="input" type="date" [disabled]="newExp.isCurrent" /></div>
              <div class="field check-field">
                <label><input type="checkbox" [(ngModel)]="newExp.isCurrent" /> Currently working here</label>
              </div>
              <div class="field full"><label>Description</label><textarea [(ngModel)]="newExp.description" class="input textarea" rows="2" placeholder="What you did..."></textarea></div>
            </div>
            <button class="btn btn-primary" (click)="addExperience()">Add Experience</button>
          </div>
        </div>

        <!-- Education -->
        <div class="card">
          <h3 class="card-title">Education</h3>
          <div class="list-items">
            <div class="list-item" *ngFor="let edu of profile.educations">
              <div class="item-info">
                <span class="item-name">{{ edu.degree }} · {{ edu.institution }}</span>
                <span class="item-meta">{{ edu.startDate | date:'yyyy' }} — {{ edu.endDate ? (edu.endDate | date:'yyyy') : 'Present' }}</span>
              </div>
              <button class="btn-del" (click)="deleteEducation(edu.id)">✕</button>
            </div>
            <div class="empty-list" *ngIf="!profile.educations.length">No education added yet.</div>
          </div>
          <div class="add-form">
            <h4>Add Education</h4>
            <div class="form-grid sm">
              <div class="field"><label>Degree</label><input [(ngModel)]="newEdu.degree" class="input" placeholder="B.Tech in CS" /></div>
              <div class="field"><label>Institution</label><input [(ngModel)]="newEdu.institution" class="input" placeholder="MIT" /></div>
              <div class="field"><label>Field of Study</label><input [(ngModel)]="newEdu.fieldOfStudy" class="input" placeholder="Computer Science" /></div>
              <div class="field"><label>Start Year</label><input [(ngModel)]="newEdu.startDate" class="input" type="date" /></div>
              <div class="field"><label>End Year</label><input [(ngModel)]="newEdu.endDate" class="input" type="date" /></div>
              <div class="field full"><label>Description</label><textarea [(ngModel)]="newEdu.description" class="input textarea" rows="2" placeholder="Activities, GPA, etc."></textarea></div>
            </div>
            <button class="btn btn-primary" (click)="addEducation()">Add Education</button>
          </div>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 860px; }
    .page-header { margin-bottom: 1.5rem; }
    .page-title { font-family: 'Playfair Display', serif; color: #f1f1f1; font-size: 1.8rem; font-weight: 700; }
    .loading { color: #52525b; font-family: 'DM Sans', sans-serif; }

    .sections { display: flex; flex-direction: column; gap: 1.5rem; }
    .card {
      padding: 1.75rem; background: rgba(255,255,255,0.02);
      border: 1px solid rgba(255,255,255,0.07); border-radius: 14px;
    }
    .card-title {
      font-family: 'DM Sans', sans-serif; color: #f1f1f1; font-size: 1rem;
      font-weight: 600; margin-bottom: 1.25rem; padding-bottom: 0.75rem;
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }

    .avatar-row { display: flex; align-items: center; gap: 1.5rem; }
    .avatar-preview {
      width: 80px; height: 80px; border-radius: 50%; overflow: hidden;
      background: linear-gradient(135deg, #1a1a2e, #16213e);
      display: flex; align-items: center; justify-content: center;
      font-family: 'Playfair Display', serif; color: #f59e0b; font-size: 1.5rem;
      font-weight: 700; flex-shrink: 0; border: 2px solid rgba(245,158,11,0.3);
    }
    .avatar-preview img { width: 100%; height: 100%; object-fit: cover; }
    .hint { color: #52525b; font-size: 0.8rem; margin-top: 0.4rem; }

    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .form-grid.sm { grid-template-columns: 1fr 1fr 1fr; }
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
    .input:disabled { opacity: 0.4; }
    .textarea { resize: vertical; }

    .save-row { display: flex; align-items: center; justify-content: flex-end; gap: 1rem; margin-top: 1.25rem; }
    .save-msg { color: #10b981; font-size: 0.85rem; font-family: 'DM Sans', sans-serif; }

    .btn {
      padding: 0.65rem 1.4rem; border-radius: 8px; font-size: 0.875rem;
      font-weight: 600; cursor: pointer; border: none; font-family: 'DM Sans', sans-serif;
      transition: all 0.2s; white-space: nowrap;
    }
    .btn-primary { background: linear-gradient(135deg, #f59e0b, #d97706); color: #0a0a0c; }
    .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 4px 16px rgba(245,158,11,0.25); }
    .btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.15); color: #f1f1f1; }
    .btn-outline:hover { border-color: #f59e0b; color: #f59e0b; }

    .list-items { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1.25rem; }
    .list-item {
      display: flex; align-items: center; justify-content: space-between;
      padding: 0.75rem 1rem; background: rgba(255,255,255,0.02);
      border: 1px solid rgba(255,255,255,0.06); border-radius: 8px;
    }
    .item-info { display: flex; flex-direction: column; gap: 0.15rem; }
    .item-name { color: #d4d4d8; font-size: 0.9rem; }
    .item-meta { color: #52525b; font-size: 0.78rem; font-family: 'JetBrains Mono', monospace; }
    .btn-del {
      background: none; border: none; color: #52525b; cursor: pointer;
      font-size: 0.8rem; padding: 0.25rem 0.5rem; border-radius: 4px; transition: all 0.2s;
    }
    .btn-del:hover { color: #ef4444; background: rgba(239,68,68,0.08); }
    .empty-list { color: #3f3f46; font-size: 0.85rem; padding: 0.5rem 0; }

    .add-form { border-top: 1px solid rgba(255,255,255,0.05); padding-top: 1.25rem; }
    .add-form h4 { color: #71717a; font-size: 0.82rem; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 0.75rem; font-family: 'JetBrains Mono', monospace; }
    .form-row { display: flex; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 0.75rem; }
    .form-row .input { flex: 1; min-width: 140px; }

    @media (max-width: 640px) {
      .form-grid, .form-grid.sm { grid-template-columns: 1fr; }
    }
  `]
})
export class AdminProfileComponent implements OnInit {
  profile: Profile | null = null;
  loading = true;
  saveMsg = '';

  newSkill = { name: '', category: '', proficiency: 80 };
  newExp: any = { position: '', company: '', location: '', startDate: '', endDate: '', isCurrent: false, description: '' };
  newEdu: any = { degree: '', institution: '', fieldOfStudy: '', startDate: '', endDate: '', description: '' };

  constructor(private profileService: ProfileService) {}

  ngOnInit() {
    this.profileService.getProfile().subscribe({
      next: (p) => { this.profile = p; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  getInitials() {
    return (this.profile?.fullName || 'YN').split(' ').map(n => n[0]).join('').toUpperCase();
  }

  onAvatarFile(e: Event) {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.profileService.uploadProfileImage(file).subscribe({
      next: (res) => { if (this.profile) this.profile.profileImageUrl = res.url; },
      error: () => alert('Upload failed.')
    });
  }

  saveProfile() {
    if (!this.profile) return;
    this.profileService.updateProfile(this.profile).subscribe({
      next: () => { this.saveMsg = 'Saved!'; setTimeout(() => this.saveMsg = '', 2500); },
      error: () => { this.saveMsg = 'Save failed.'; }
    });
  }

  addSkill() {
    if (!this.newSkill.name || !this.newSkill.category) return;
    this.profileService.addSkill(this.newSkill).subscribe({
      next: (skill) => {
        this.profile!.skills.push(skill);
        this.newSkill = { name: '', category: '', proficiency: 80 };
      }
    });
  }

  deleteSkill(id: number) {
    this.profileService.deleteSkill(id).subscribe({
      next: () => { this.profile!.skills = this.profile!.skills.filter(s => s.id !== id); }
    });
  }

  addExperience() {
    if (!this.newExp.position || !this.newExp.company) return;
    this.profileService.addExperience(this.newExp).subscribe({
      next: (exp) => {
        this.profile!.experiences.push(exp);
        this.newExp = { position: '', company: '', location: '', startDate: '', endDate: '', isCurrent: false, description: '' };
      }
    });
  }

  deleteExperience(id: number) {
    this.profileService.deleteExperience(id).subscribe({
      next: () => { this.profile!.experiences = this.profile!.experiences.filter(e => e.id !== id); }
    });
  }

  addEducation() {
    if (!this.newEdu.degree || !this.newEdu.institution) return;
    this.profileService.addEducation(this.newEdu).subscribe({
      next: (edu) => {
        this.profile!.educations.push(edu);
        this.newEdu = { degree: '', institution: '', fieldOfStudy: '', startDate: '', endDate: '', description: '' };
      }
    });
  }

  deleteEducation(id: number) {
    this.profileService.deleteEducation(id).subscribe({
      next: () => { this.profile!.educations = this.profile!.educations.filter(e => e.id !== id); }
    });
  }
}

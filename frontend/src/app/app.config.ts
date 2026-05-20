import { ApplicationConfig } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';

import { HomeComponent } from './pages/home/home.component';
import { BlogListComponent } from './pages/blog/blog-list.component';
import { BlogDetailComponent } from './pages/blog/blog-detail.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { GalleryComponent } from './pages/gallery/gallery.component';
import { ContactComponent } from './pages/contact/contact.component';

import { AdminLoginComponent } from './pages/admin/admin-login.component';
import { AdminShellComponent } from './pages/admin/admin-shell.component';
import { AdminProfileComponent } from './pages/admin/admin-profile.component';
import { AdminProjectsComponent } from './pages/admin/admin-projects.component';
import { AdminBlogComponent } from './pages/admin/admin-blog.component';
import { AdminGalleryComponent } from './pages/admin/admin-gallery.component';
import { AdminMessagesComponent } from './pages/admin/admin-messages.component';
import { adminGuard } from './guards/admin.guard';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'blog', component: BlogListComponent },
  { path: 'blog/:slug', component: BlogDetailComponent },
  { path: 'projects', component: ProjectsComponent },
  { path: 'gallery', component: GalleryComponent },
  { path: 'contact', component: ContactComponent },
  {
    path: 'admin',
    children: [
      { path: 'login', component: AdminLoginComponent },
      {
        path: '',
        component: AdminShellComponent,
        canActivate: [adminGuard],
        children: [
          { path: 'profile', component: AdminProfileComponent },
          { path: 'projects', component: AdminProjectsComponent },
          { path: 'blog', component: AdminBlogComponent },
          { path: 'gallery', component: AdminGalleryComponent },
          { path: 'messages', component: AdminMessagesComponent },
          { path: '', redirectTo: 'profile', pathMatch: 'full' }
        ]
      }
    ]
  },
  { path: '**', redirectTo: '' }
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideAnimations()
  ]
};

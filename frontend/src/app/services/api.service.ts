import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  Profile, BlogPost, BlogPostList, Project, ProjectList,
  ContactMessage, GalleryPhoto, PagedResult
} from '../models/models';

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private url = `${environment.apiUrl}/profile`;

  constructor(private http: HttpClient) {}

  getProfile(): Observable<Profile> {
    return this.http.get<Profile>(this.url);
  }

  updateProfile(data: Partial<Profile>): Observable<Profile> {
    return this.http.put<Profile>(this.url, data);
  }

  uploadProfileImage(file: File): Observable<{ url: string }> {
    const fd = new FormData();
    fd.append('file', file);
    return this.http.post<{ url: string }>(`${this.url}/image`, fd);
  }

  addSkill(skill: { name: string; category: string; proficiency: number }): Observable<any> {
    return this.http.post(`${this.url}/skills`, skill);
  }

  deleteSkill(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/skills/${id}`);
  }

  addExperience(exp: any): Observable<any> {
    return this.http.post(`${this.url}/experience`, exp);
  }

  deleteExperience(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/experience/${id}`);
  }

  addEducation(edu: any): Observable<any> {
    return this.http.post(`${this.url}/education`, edu);
  }

  deleteEducation(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/education/${id}`);
  }
}

@Injectable({ providedIn: 'root' })
export class BlogService {
  private url = `${environment.apiUrl}/blog`;

  constructor(private http: HttpClient) {}

  getPosts(page = 1, pageSize = 10, publishedOnly = true, tag?: string): Observable<PagedResult<BlogPostList>> {
    let params = new HttpParams()
      .set('page', page).set('pageSize', pageSize).set('publishedOnly', publishedOnly);
    if (tag) params = params.set('tag', tag);
    return this.http.get<PagedResult<BlogPostList>>(this.url, { params });
  }

  getPostBySlug(slug: string): Observable<BlogPost> {
    return this.http.get<BlogPost>(`${this.url}/${slug}`);
  }

  createPost(post: any): Observable<BlogPost> {
    return this.http.post<BlogPost>(this.url, post);
  }

  updatePost(id: number, post: any): Observable<BlogPost> {
    return this.http.put<BlogPost>(`${this.url}/${id}`, post);
  }

  deletePost(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  uploadCover(id: number, file: File): Observable<{ url: string }> {
    const fd = new FormData();
    fd.append('file', file);
    return this.http.post<{ url: string }>(`${this.url}/${id}/cover`, fd);
  }
}

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private url = `${environment.apiUrl}/project`;

  constructor(private http: HttpClient) {}

  getAll(category?: string, featured?: boolean): Observable<ProjectList[]> {
    let params = new HttpParams();
    if (category) params = params.set('category', category);
    if (featured !== undefined) params = params.set('featured', featured);
    return this.http.get<ProjectList[]>(this.url, { params });
  }

  getById(id: number): Observable<Project> {
    return this.http.get<Project>(`${this.url}/${id}`);
  }

  create(project: any): Observable<Project> {
    return this.http.post<Project>(this.url, project);
  }

  update(id: number, project: any): Observable<Project> {
    return this.http.put<Project>(`${this.url}/${id}`, project);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  uploadImage(id: number, file: File): Observable<{ url: string }> {
    const fd = new FormData();
    fd.append('file', file);
    return this.http.post<{ url: string }>(`${this.url}/${id}/image`, fd);
  }
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  private url = `${environment.apiUrl}/contact`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<ContactMessage[]> {
    return this.http.get<ContactMessage[]>(this.url);
  }

  send(msg: { name: string; email: string; subject?: string; message: string }): Observable<any> {
    return this.http.post(this.url, msg);
  }

  markRead(id: number): Observable<void> {
    return this.http.put<void>(`${this.url}/${id}/read`, {});
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

@Injectable({ providedIn: 'root' })
export class GalleryService {
  private url = `${environment.apiUrl}/gallery`;

  constructor(private http: HttpClient) {}

  getAll(category?: string): Observable<GalleryPhoto[]> {
    let params = new HttpParams();
    if (category) params = params.set('category', category);
    return this.http.get<GalleryPhoto[]>(this.url, { params });
  }

  upload(file: File, data: { title?: string; description?: string; category?: string; sortOrder: number }): Observable<GalleryPhoto> {
    const fd = new FormData();
    fd.append('file', file);
    if (data.title) fd.append('title', data.title);
    if (data.description) fd.append('description', data.description);
    if (data.category) fd.append('category', data.category);
    fd.append('sortOrder', data.sortOrder.toString());
    return this.http.post<GalleryPhoto>(this.url, fd);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

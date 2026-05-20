// ── Profile ──────────────────────────────────────────────
export interface Profile {
  id: number;
  fullName: string;
  title: string;
  bio: string;
  profileImageUrl?: string;
  resumeUrl?: string;
  email?: string;
  phone?: string;
  location?: string;
  linkedInUrl?: string;
  gitHubUrl?: string;
  twitterUrl?: string;
  websiteUrl?: string;
  skills: Skill[];
  experiences: Experience[];
  educations: Education[];
}

export interface Skill {
  id: number;
  name: string;
  category: string;
  proficiency: number;
}

export interface Experience {
  id: number;
  company: string;
  position: string;
  description?: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  location?: string;
}

export interface Education {
  id: number;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startDate: string;
  endDate?: string;
  description?: string;
}

// ── Blog ─────────────────────────────────────────────────
export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  coverImageUrl?: string;
  tags?: string;
  isPublished: boolean;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPostList {
  id: number;
  title: string;
  slug: string;
  excerpt?: string;
  coverImageUrl?: string;
  tags?: string;
  isPublished: boolean;
  viewCount: number;
  createdAt: string;
}

// ── Project ──────────────────────────────────────────────
export interface Project {
  id: number;
  title: string;
  description?: string;
  longDescription?: string;
  imageUrl?: string;
  liveUrl?: string;
  gitHubUrl?: string;
  technologies?: string;
  category: string;
  isFeatured: boolean;
  sortOrder: number;
  createdAt: string;
  images: ProjectImage[];
}

export interface ProjectList {
  id: number;
  title: string;
  description?: string;
  imageUrl?: string;
  liveUrl?: string;
  gitHubUrl?: string;
  technologies?: string;
  category: string;
  isFeatured: boolean;
  sortOrder: number;
}

export interface ProjectImage {
  id: number;
  imageUrl: string;
  caption?: string;
  sortOrder: number;
}

// ── Contact ──────────────────────────────────────────────
export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject?: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

// ── Gallery ──────────────────────────────────────────────
export interface GalleryPhoto {
  id: number;
  imageUrl: string;
  title?: string;
  description?: string;
  category?: string;
  sortOrder: number;
  createdAt: string;
}

// ── Paged Result ─────────────────────────────────────────
export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
}

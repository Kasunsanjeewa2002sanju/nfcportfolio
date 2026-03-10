import { Request } from 'express';

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  EDITOR = 'EDITOR',
}

export interface IUser {
  _id: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  name: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IExperience {
  company: string;
  title: string;
  startDate: Date;
  endDate?: Date;
  isCurrent: boolean;
  highlights: string[];
}

export interface IService {
  name: string;
  description: string;
}

export interface IGalleryItem {
  url: string;
  caption?: string;
}

export interface IPortfolio {
  _id: string;
  slug: string;
  published: boolean;
  deletedAt?: Date;
  theme: string;
  
  // Profile
  fullName: string;
  roleTitle?: string;
  company?: string;
  bio?: string;
  about?: string;
  
  // Contact
  phone?: string;
  whatsappNumber?: string;
  email?: string;
  location?: string;
  
  // Links
  websiteUrl?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  tiktokUrl?: string;
  
  // Media
  avatarUrl?: string;
  coverUrl?: string;
  gallery: IGalleryItem[];
  
  // Experience & Skills
  experience: IExperience[];
  skills: string[];
  services: IService[];
  
  // Meta
  viewCount: number;
  createdBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: UserRole;
  };
}

export interface JwtPayload {
  id: string;
  email: string;
  role: UserRole;
}

export interface Experience {
  company: string;
  title: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  highlights: string[];
}

export interface Service {
  name: string;
  description: string;
}

export interface GalleryItem {
  url: string;
  caption?: string;
}

export interface Portfolio {
  _id: string;
  slug: string;
  published: boolean;
  theme: string;
  fullName: string;
  roleTitle?: string;
  company?: string;
  bio?: string;
  about?: string;
  phone?: string;
  whatsappNumber?: string;
  email?: string;
  location?: string;
  websiteUrl?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  tiktokUrl?: string;
  avatarUrl?: string;
  coverUrl?: string;
  gallery: GalleryItem[];
  experience: Experience[];
  skills: string[];
  services: Service[];
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}

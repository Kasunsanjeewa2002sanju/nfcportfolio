import mongoose, { Schema, Document } from 'mongoose';

export interface IExperienceDoc {
  company: string;
  title: string;
  startDate: Date;
  endDate?: Date;
  isCurrent: boolean;
  highlights: string[];
}

export interface IServiceDoc {
  name: string;
  description: string;
}

export interface IGalleryItemDoc {
  url: string;
  caption?: string;
}

export interface IPortfolioDocument extends Document {
  slug: string;
  published: boolean;
  deletedAt?: Date;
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
  gallery: IGalleryItemDoc[];
  
  experience: IExperienceDoc[];
  skills: string[];
  services: IServiceDoc[];
  
  viewCount: number;
  createdBy?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const experienceSchema = new Schema<IExperienceDoc>(
  {
    company: { type: String, required: true },
    title: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    isCurrent: { type: Boolean, default: false },
    highlights: [{ type: String }],
  },
  { _id: false }
);

const serviceSchema = new Schema<IServiceDoc>(
  {
    name: { type: String, required: true },
    description: { type: String, default: '' },
  },
  { _id: false }
);

const galleryItemSchema = new Schema<IGalleryItemDoc>(
  {
    url: { type: String, required: true },
    caption: { type: String },
  },
  { _id: false }
);

const portfolioSchema = new Schema<IPortfolioDocument>(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    published: {
      type: Boolean,
      default: false,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
    theme: {
      type: String,
      default: 'modern-dark',
    },
    
    // Profile
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    roleTitle: { type: String, trim: true },
    company: { type: String, trim: true },
    bio: { type: String },
    about: { type: String },
    
    // Contact
    phone: { type: String },
    whatsappNumber: { type: String },
    email: { type: String, lowercase: true },
    location: { type: String },
    
    // Links
    websiteUrl: { type: String },
    facebookUrl: { type: String },
    instagramUrl: { type: String },
    linkedinUrl: { type: String },
    githubUrl: { type: String },
    tiktokUrl: { type: String },
    
    // Media
    avatarUrl: { type: String },
    coverUrl: { type: String },
    gallery: [galleryItemSchema],
    
    // Experience & Skills
    experience: [experienceSchema],
    skills: [{ type: String }],
    services: [serviceSchema],
    
    // Meta
    viewCount: { type: Number, default: 0 },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  {
    timestamps: true,
  }
);

// Index for soft delete queries
portfolioSchema.index({ deletedAt: 1 });
portfolioSchema.index({ slug: 1, deletedAt: 1 });

export const Portfolio = mongoose.model<IPortfolioDocument>('Portfolio', portfolioSchema);

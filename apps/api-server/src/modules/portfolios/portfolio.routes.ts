import { Router } from 'express';
import { portfolioController } from './portfolio.controller';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/rbac';
import { validate } from '../../middleware/validate';
import { z } from 'zod';
import { UserRole } from '../../types';

const router = Router();

// Validation schemas
const experienceSchema = z.object({
  company: z.string().min(1),
  title: z.string().min(1),
  startDate: z.string().or(z.date()),
  endDate: z.string().or(z.date()).optional(),
  isCurrent: z.boolean().optional(),
  highlights: z.array(z.string()).optional(),
});

const serviceSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
});

const galleryItemSchema = z.object({
  url: z.string().url(),
  caption: z.string().optional(),
});

const createPortfolioSchema = z.object({
  body: z.object({
    fullName: z.string().min(1),
    slug: z.string().optional(),
    roleTitle: z.string().optional(),
    company: z.string().optional(),
    bio: z.string().optional(),
    about: z.string().optional(),
    phone: z.string().optional(),
    whatsappNumber: z.string().optional(),
    email: z.string().email().optional().or(z.literal('')),
    location: z.string().optional(),
    websiteUrl: z.string().optional(),
    facebookUrl: z.string().optional(),
    instagramUrl: z.string().optional(),
    linkedinUrl: z.string().optional(),
    githubUrl: z.string().optional(),
    tiktokUrl: z.string().optional(),
    avatarUrl: z.string().optional(),
    coverUrl: z.string().optional(),
    gallery: z.array(galleryItemSchema).optional(),
    experience: z.array(experienceSchema).optional(),
    skills: z.array(z.string()).optional(),
    services: z.array(serviceSchema).optional(),
    theme: z.string().optional(),
    published: z.boolean().optional(),
  }),
});

const updatePortfolioSchema = z.object({
  body: createPortfolioSchema.shape.body.partial(),
  params: z.object({
    id: z.string(),
  }),
});

const publishSchema = z.object({
  body: z.object({
    published: z.boolean(),
  }),
  params: z.object({
    id: z.string(),
  }),
});

// Admin routes (protected)
router.use(authenticate);
router.use(authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.EDITOR));

router.get('/', portfolioController.list.bind(portfolioController));
router.post(
  '/',
  validate(createPortfolioSchema),
  portfolioController.create.bind(portfolioController)
);
router.get('/check-slug/:slug', portfolioController.checkSlug.bind(portfolioController));
router.get('/:id', portfolioController.getById.bind(portfolioController));
router.put(
  '/:id',
  validate(updatePortfolioSchema),
  portfolioController.update.bind(portfolioController)
);
router.delete('/:id', portfolioController.delete.bind(portfolioController));
router.patch(
  '/:id/publish',
  validate(publishSchema),
  portfolioController.togglePublish.bind(portfolioController)
);

export default router;

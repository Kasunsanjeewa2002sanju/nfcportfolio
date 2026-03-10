import { Router } from 'express';
import { authController } from './auth.controller';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/rbac';
import { validate } from '../../middleware/validate';
import { z } from 'zod';
import { UserRole } from '../../types';

const router = Router();

const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(6),
  }),
});

const refreshSchema = z.object({
  body: z.object({
    refreshToken: z.string(),
  }),
});

const createAdminSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(6),
    name: z.string().min(1),
    role: z.enum([UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.EDITOR]).optional(),
  }),
});

router.post('/login', validate(loginSchema), authController.login.bind(authController));
router.post('/refresh', validate(refreshSchema), authController.refresh.bind(authController));
router.post('/logout', authController.logout.bind(authController));

// Create admin - only super admin can do this
router.post(
  '/admin',
  authenticate,
  authorize(UserRole.SUPER_ADMIN),
  validate(createAdminSchema),
  authController.createAdmin.bind(authController)
);

export default router;

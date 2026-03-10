import { Router } from 'express';
import { portfolioController } from '../portfolios/portfolio.controller';

const router = Router();

// Public portfolio routes (no auth required)
router.get('/portfolios/:slug', portfolioController.getBySlug.bind(portfolioController));
router.get('/portfolios/:slug/vcard', portfolioController.getVCard.bind(portfolioController));

export default router;

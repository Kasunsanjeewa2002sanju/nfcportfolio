import { Request, Response, NextFunction } from 'express';
import { portfolioService } from './portfolio.service';
import { AuthRequest } from '../../types';
import { generateVCard } from '../../utils/vcard';

export class PortfolioController {
  // Admin endpoints
  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const portfolio = await portfolioService.create(req.body, req.user?.id);

      res.status(201).json({
        success: true,
        data: portfolio,
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const portfolio = await portfolioService.update(id, req.body);

      res.json({
        success: true,
        data: portfolio,
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      await portfolioService.delete(id);

      res.json({
        success: true,
        message: 'Portfolio deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const portfolio = await portfolioService.getById(id);

      res.json({
        success: true,
        data: portfolio,
      });
    } catch (error) {
      next(error);
    }
  }

  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const { page, limit, search, sort, published } = req.query;

      const result = await portfolioService.list({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        search: search as string,
        sort: sort as string,
        published: published !== undefined ? published === 'true' : undefined,
      });

      res.json({
        success: true,
        data: result.portfolios,
        pagination: result.pagination,
      });
    } catch (error) {
      next(error);
    }
  }

  async togglePublish(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { published } = req.body;
      const portfolio = await portfolioService.togglePublish(id, published);

      res.json({
        success: true,
        data: portfolio,
      });
    } catch (error) {
      next(error);
    }
  }

  async checkSlug(req: Request, res: Response, next: NextFunction) {
    try {
      const { slug } = req.params;
      const { excludeId } = req.query;
      const available = await portfolioService.checkSlugAvailability(
        slug,
        excludeId as string
      );

      res.json({
        success: true,
        data: { available },
      });
    } catch (error) {
      next(error);
    }
  }

  // Public endpoints
  async getBySlug(req: Request, res: Response, next: NextFunction) {
    try {
      const { slug } = req.params;
      const portfolio = await portfolioService.getBySlug(slug);

      res.json({
        success: true,
        data: portfolio,
      });
    } catch (error) {
      next(error);
    }
  }

  async getVCard(req: Request, res: Response, next: NextFunction) {
    try {
      const { slug } = req.params;
      const portfolio = await portfolioService.getBySlug(slug);

      const vcard = generateVCard({
        fullName: portfolio.fullName,
        roleTitle: portfolio.roleTitle,
        company: portfolio.company,
        phone: portfolio.phone,
        email: portfolio.email,
        website: portfolio.websiteUrl,
        location: portfolio.location,
        avatarUrl: portfolio.avatarUrl,
        linkedinUrl: portfolio.linkedinUrl,
        facebookUrl: portfolio.facebookUrl,
        instagramUrl: portfolio.instagramUrl,
      });

      res.setHeader('Content-Type', 'text/vcard');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${portfolio.slug}.vcf"`
      );
      res.send(vcard);
    } catch (error) {
      next(error);
    }
  }
}

export const portfolioController = new PortfolioController();

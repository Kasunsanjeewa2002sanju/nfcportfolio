import { Portfolio, IPortfolioDocument } from './portfolio.model';
import { generateSlug, sanitizeSlug } from '../../utils/slug';
import { AppError } from '../../middleware/errorHandler';

export interface CreatePortfolioDto {
  fullName: string;
  slug?: string;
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
  gallery?: { url: string; caption?: string }[];
  experience?: {
    company: string;
    title: string;
    startDate: Date;
    endDate?: Date;
    isCurrent: boolean;
    highlights: string[];
  }[];
  skills?: string[];
  services?: { name: string; description: string }[];
  theme?: string;
  published?: boolean;
}

export interface UpdatePortfolioDto extends Partial<CreatePortfolioDto> {}

export interface ListPortfoliosQuery {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
  published?: boolean;
}

export class PortfolioService {
  async create(data: CreatePortfolioDto, userId?: string): Promise<IPortfolioDocument> {
    let slug = data.slug ? sanitizeSlug(data.slug) : generateSlug(data.fullName);

    // Check if slug exists
    const existingPortfolio = await Portfolio.findOne({ slug, deletedAt: null });
    if (existingPortfolio) {
      slug = generateSlug(data.fullName);
    }

    const portfolio = await Portfolio.create({
      ...data,
      slug,
      createdBy: userId,
    });

    return portfolio;
  }

  async update(id: string, data: UpdatePortfolioDto): Promise<IPortfolioDocument> {
    if (data.slug) {
      data.slug = sanitizeSlug(data.slug);
      const existingPortfolio = await Portfolio.findOne({
        slug: data.slug,
        _id: { $ne: id },
        deletedAt: null,
      });
      if (existingPortfolio) {
        throw new AppError('Slug already exists', 400);
      }
    }

    const portfolio = await Portfolio.findOneAndUpdate(
      { _id: id, deletedAt: null },
      { $set: data },
      { new: true, runValidators: true }
    );

    if (!portfolio) {
      throw new AppError('Portfolio not found', 404);
    }

    return portfolio;
  }

  async delete(id: string): Promise<void> {
    const portfolio = await Portfolio.findOneAndUpdate(
      { _id: id, deletedAt: null },
      { $set: { deletedAt: new Date() } },
      { new: true }
    );

    if (!portfolio) {
      throw new AppError('Portfolio not found', 404);
    }
  }

  async getById(id: string): Promise<IPortfolioDocument> {
    const portfolio = await Portfolio.findOne({ _id: id, deletedAt: null });

    if (!portfolio) {
      throw new AppError('Portfolio not found', 404);
    }

    return portfolio;
  }

  async getBySlug(slug: string): Promise<IPortfolioDocument> {
    const portfolio = await Portfolio.findOneAndUpdate(
      { slug, deletedAt: null, published: true },
      { $inc: { viewCount: 1 } },
      { new: true }
    );

    if (!portfolio) {
      throw new AppError('Portfolio not found', 404);
    }

    return portfolio;
  }

  async list(query: ListPortfoliosQuery) {
    const {
      page = 1,
      limit = 10,
      search,
      sort = '-createdAt',
      published,
    } = query;

    const filter: Record<string, unknown> = { deletedAt: null };

    if (search) {
      filter.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { slug: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
      ];
    }

    if (published !== undefined) {
      filter.published = published;
    }

    const skip = (page - 1) * limit;

    const [portfolios, total] = await Promise.all([
      Portfolio.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .select('-__v'),
      Portfolio.countDocuments(filter),
    ]);

    return {
      portfolios,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async togglePublish(id: string, published: boolean): Promise<IPortfolioDocument> {
    const portfolio = await Portfolio.findOneAndUpdate(
      { _id: id, deletedAt: null },
      { $set: { published } },
      { new: true }
    );

    if (!portfolio) {
      throw new AppError('Portfolio not found', 404);
    }

    return portfolio;
  }

  async checkSlugAvailability(slug: string, excludeId?: string): Promise<boolean> {
    const filter: Record<string, unknown> = {
      slug: sanitizeSlug(slug),
      deletedAt: null,
    };

    if (excludeId) {
      filter._id = { $ne: excludeId };
    }

    const existing = await Portfolio.findOne(filter);
    return !existing;
  }
}

export const portfolioService = new PortfolioService();

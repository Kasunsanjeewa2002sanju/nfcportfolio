import { Portfolio } from './types';

const API_URL = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

export async function getPortfolioBySlug(slug: string): Promise<Portfolio | null> {
  try {
    const response = await fetch(`${API_URL}/public/portfolios/${slug}`, {
      cache: 'no-store', // Always fetch fresh data
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data.data as Portfolio;
  } catch (error) {
    console.error('Error fetching portfolio:', error);
    return null;
  }
}

export function getVCardUrl(slug: string): string {
  return `${API_URL}/public/portfolios/${slug}/vcard`;
}

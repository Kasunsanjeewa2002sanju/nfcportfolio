import http from './http'

export interface Experience {
  company: string
  title: string
  startDate: string
  endDate?: string
  isCurrent: boolean
  highlights: string[]
}

export interface Service {
  name: string
  description: string
}

export interface GalleryItem {
  url: string
  caption?: string
}

export interface Portfolio {
  _id: string
  slug: string
  published: boolean
  theme: string
  fullName: string
  roleTitle?: string
  company?: string
  bio?: string
  about?: string
  phone?: string
  whatsappNumber?: string
  email?: string
  location?: string
  websiteUrl?: string
  facebookUrl?: string
  instagramUrl?: string
  linkedinUrl?: string
  githubUrl?: string
  tiktokUrl?: string
  avatarUrl?: string
  coverUrl?: string
  gallery: GalleryItem[]
  experience: Experience[]
  skills: string[]
  services: Service[]
  viewCount: number
  createdAt: string
  updatedAt: string
}

export interface CreatePortfolioDto {
  fullName: string
  slug?: string
  roleTitle?: string
  company?: string
  bio?: string
  about?: string
  phone?: string
  whatsappNumber?: string
  email?: string
  location?: string
  websiteUrl?: string
  facebookUrl?: string
  instagramUrl?: string
  linkedinUrl?: string
  githubUrl?: string
  tiktokUrl?: string
  avatarUrl?: string
  coverUrl?: string
  gallery?: GalleryItem[]
  experience?: Experience[]
  skills?: string[]
  services?: Service[]
  theme?: string
  published?: boolean
}

export interface PortfolioListResponse {
  success: boolean
  data: Portfolio[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface PortfolioResponse {
  success: boolean
  data: Portfolio
}

export const portfolioApi = {
  list: (params?: { page?: number; limit?: number; search?: string; sort?: string }) => {
    return http.get<PortfolioListResponse>('/admin/portfolios', { params })
  },

  getById: (id: string) => {
    return http.get<PortfolioResponse>(`/admin/portfolios/${id}`)
  },

  create: (data: CreatePortfolioDto) => {
    return http.post<PortfolioResponse>('/admin/portfolios', data)
  },

  update: (id: string, data: Partial<CreatePortfolioDto>) => {
    return http.put<PortfolioResponse>(`/admin/portfolios/${id}`, data)
  },

  delete: (id: string) => {
    return http.delete(`/admin/portfolios/${id}`)
  },

  togglePublish: (id: string, published: boolean) => {
    return http.patch<PortfolioResponse>(`/admin/portfolios/${id}/publish`, { published })
  },

  checkSlug: (slug: string, excludeId?: string) => {
    return http.get<{ success: boolean; data: { available: boolean } }>(
      `/admin/portfolios/check-slug/${slug}`,
      { params: { excludeId } }
    )
  },
}

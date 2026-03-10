import { defineStore } from 'pinia'
import { portfolioApi, Portfolio, CreatePortfolioDto } from '@/api/portfolio.api'

interface PortfolioState {
  portfolios: Portfolio[]
  currentPortfolio: Portfolio | null
  loading: boolean
  error: string | null
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export const usePortfolioStore = defineStore('portfolio', {
  state: (): PortfolioState => ({
    portfolios: [],
    currentPortfolio: null,
    loading: false,
    error: null,
    pagination: {
      page: 1,
      limit: 10,
      total: 0,
      totalPages: 0,
    },
  }),

  actions: {
    async fetchPortfolios(params?: { page?: number; limit?: number; search?: string; sort?: string }) {
      this.loading = true
      this.error = null

      try {
        const response = await portfolioApi.list(params)
        this.portfolios = response.data.data
        this.pagination = response.data.pagination
      } catch (error: unknown) {
        const err = error as { response?: { data?: { message?: string } } }
        this.error = err.response?.data?.message || 'Failed to fetch portfolios'
      } finally {
        this.loading = false
      }
    },

    async fetchPortfolio(id: string) {
      this.loading = true
      this.error = null

      try {
        const response = await portfolioApi.getById(id)
        this.currentPortfolio = response.data.data
        return response.data.data
      } catch (error: unknown) {
        const err = error as { response?: { data?: { message?: string } } }
        this.error = err.response?.data?.message || 'Failed to fetch portfolio'
        return null
      } finally {
        this.loading = false
      }
    },

    async createPortfolio(data: CreatePortfolioDto) {
      this.loading = true
      this.error = null

      try {
        const response = await portfolioApi.create(data)
        this.portfolios.unshift(response.data.data)
        return response.data.data
      } catch (error: unknown) {
        const err = error as { response?: { data?: { message?: string } } }
        this.error = err.response?.data?.message || 'Failed to create portfolio'
        return null
      } finally {
        this.loading = false
      }
    },

    async updatePortfolio(id: string, data: Partial<CreatePortfolioDto>) {
      this.loading = true
      this.error = null

      try {
        const response = await portfolioApi.update(id, data)
        const index = this.portfolios.findIndex((p) => p._id === id)
        if (index !== -1) {
          this.portfolios[index] = response.data.data
        }
        this.currentPortfolio = response.data.data
        return response.data.data
      } catch (error: unknown) {
        const err = error as { response?: { data?: { message?: string } } }
        this.error = err.response?.data?.message || 'Failed to update portfolio'
        return null
      } finally {
        this.loading = false
      }
    },

    async deletePortfolio(id: string) {
      this.loading = true
      this.error = null

      try {
        await portfolioApi.delete(id)
        this.portfolios = this.portfolios.filter((p) => p._id !== id)
        return true
      } catch (error: unknown) {
        const err = error as { response?: { data?: { message?: string } } }
        this.error = err.response?.data?.message || 'Failed to delete portfolio'
        return false
      } finally {
        this.loading = false
      }
    },

    async togglePublish(id: string, published: boolean) {
      try {
        const response = await portfolioApi.togglePublish(id, published)
        const index = this.portfolios.findIndex((p) => p._id === id)
        if (index !== -1) {
          this.portfolios[index] = response.data.data
        }
        if (this.currentPortfolio?._id === id) {
          this.currentPortfolio = response.data.data
        }
        return true
      } catch (error: unknown) {
        const err = error as { response?: { data?: { message?: string } } }
        this.error = err.response?.data?.message || 'Failed to toggle publish status'
        return false
      }
    },
  },
})

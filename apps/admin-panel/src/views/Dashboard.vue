<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { usePortfolioStore } from '@/store/portfolio.store'

const router = useRouter()
const portfolioStore = usePortfolioStore()

const stats = ref({
  total: 0,
  published: 0,
  drafts: 0,
})

onMounted(async () => {
  await portfolioStore.fetchPortfolios({ limit: 5 })
  stats.value.total = portfolioStore.pagination.total
  stats.value.published = portfolioStore.portfolios.filter(p => p.published).length
  stats.value.drafts = portfolioStore.portfolios.filter(p => !p.published).length
})
</script>

<template>
  <div class="space-y-6">
    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-500">Total Portfolios</p>
            <p class="text-3xl font-bold text-gray-900">{{ stats.total }}</p>
          </div>
          <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
            <svg class="w-6 h-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-500">Published</p>
            <p class="text-3xl font-bold text-green-600">{{ stats.published }}</p>
          </div>
          <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
            <svg class="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-500">Drafts</p>
            <p class="text-3xl font-bold text-yellow-600">{{ stats.drafts }}</p>
          </div>
          <div class="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
            <svg class="w-6 h-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Portfolios -->
    <div class="card">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-semibold text-gray-900">Recent Portfolios</h3>
        <button
          @click="router.push('/portfolios/create')"
          class="btn btn-accent"
        >
          + Create New
        </button>
      </div>

      <div v-if="portfolioStore.loading" class="text-center py-8">
        <p class="text-gray-500">Loading...</p>
      </div>

      <div v-else-if="portfolioStore.portfolios.length === 0" class="text-center py-8">
        <p class="text-gray-500">No portfolios yet. Create your first one!</p>
      </div>

      <div v-else class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200">
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-500">Name</th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-500">Slug</th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-500">Status</th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-500">Views</th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="portfolio in portfolioStore.portfolios"
              :key="portfolio._id"
              class="border-b border-gray-100 hover:bg-gray-50"
            >
              <td class="py-3 px-4">
                <div class="flex items-center space-x-3">
                  <img
                    v-if="portfolio.avatarUrl"
                    :src="portfolio.avatarUrl"
                    class="w-8 h-8 rounded-full object-cover"
                  />
                  <div v-else class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                    <span class="text-sm font-medium text-gray-500">
                      {{ portfolio.fullName.charAt(0).toUpperCase() }}
                    </span>
                  </div>
                  <span class="font-medium text-gray-900">{{ portfolio.fullName }}</span>
                </div>
              </td>
              <td class="py-3 px-4 text-gray-500">/p/{{ portfolio.slug }}</td>
              <td class="py-3 px-4">
                <span
                  :class="[
                    'px-2 py-1 rounded-full text-xs font-medium',
                    portfolio.published
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-700',
                  ]"
                >
                  {{ portfolio.published ? 'Published' : 'Draft' }}
                </span>
              </td>
              <td class="py-3 px-4 text-gray-500">{{ portfolio.viewCount }}</td>
              <td class="py-3 px-4">
                <div class="flex items-center space-x-2">
                  <button
                    @click="router.push(`/portfolios/${portfolio._id}/edit`)"
                    class="text-gray-400 hover:text-gray-600"
                    title="Edit"
                  >
                    <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <a
                    :href="`http://localhost:3000/p/${portfolio.slug}`"
                    target="_blank"
                    class="text-gray-400 hover:text-gray-600"
                    title="Preview"
                  >
                    <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

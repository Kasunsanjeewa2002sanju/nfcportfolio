<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { usePortfolioStore } from '@/store/portfolio.store'

const router = useRouter()
const portfolioStore = usePortfolioStore()

const search = ref('')
const showDeleteModal = ref(false)
const portfolioToDelete = ref<string | null>(null)

const fetchData = async () => {
  await portfolioStore.fetchPortfolios({
    page: portfolioStore.pagination.page,
    limit: portfolioStore.pagination.limit,
    search: search.value || undefined,
  })
}

onMounted(fetchData)

watch(search, () => {
  portfolioStore.pagination.page = 1
  fetchData()
})

const handleDelete = async () => {
  if (portfolioToDelete.value) {
    await portfolioStore.deletePortfolio(portfolioToDelete.value)
    showDeleteModal.value = false
    portfolioToDelete.value = null
  }
}

const toggling = ref<Record<string, boolean>>({})

const handleTogglePublish = async (id: string, published: boolean) => {
  try {
    toggling.value[id] = true
    await portfolioStore.togglePublish(id, !published)
  } finally {
    toggling.value[id] = false
  }
}

const changePage = (page: number) => {
  portfolioStore.pagination.page = page
  fetchData()
}
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Portfolios</h1>
        <p class="text-gray-500">Manage all your NFC portfolios</p>
      </div>
      <button
        @click="router.push('/portfolios/create')"
        class="btn btn-accent"
      >
        + Create Portfolio
      </button>
    </div>

    <!-- Search & Filters -->
    <div class="card">
      <div class="flex items-center space-x-4">
        <div class="flex-1">
          <input
            v-model="search"
            type="text"
            placeholder="Search portfolios..."
            class="input"
          />
        </div>
      </div>
    </div>

    <!-- Table -->
    <div class="card">
      <div v-if="portfolioStore.loading" class="text-center py-8">
        <p class="text-gray-500">Loading...</p>
      </div>

      <div v-else-if="portfolioStore.portfolios.length === 0" class="text-center py-8">
        <svg class="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
        <p class="text-gray-500">No portfolios found</p>
        <button
          @click="router.push('/portfolios/create')"
          class="btn btn-primary mt-4"
        >
          Create your first portfolio
        </button>
      </div>

      <div v-else class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200">
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-500">Portfolio</th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-500">Slug</th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-500">Status</th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-500">Views</th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-500">Updated</th>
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
                    class="w-10 h-10 rounded-full object-cover"
                  />
                  <div v-else class="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    <span class="text-lg font-medium text-gray-500">
                      {{ portfolio.fullName.charAt(0).toUpperCase() }}
                    </span>
                  </div>
                  <div>
                    <p class="font-medium text-gray-900">{{ portfolio.fullName }}</p>
                    <p class="text-sm text-gray-500">{{ portfolio.roleTitle || 'No title' }}</p>
                  </div>
                </div>
              </td>
              <td class="py-3 px-4">
                <code class="text-sm bg-gray-100 px-2 py-1 rounded">/p/{{ portfolio.slug }}</code>
              </td>
              <td class="py-3 px-4">
                <div class="flex items-center space-x-3">
                  <label class="inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      :checked="portfolio.published"
                      @change="handleTogglePublish(portfolio._id, portfolio.published)"
                      :disabled="toggling[portfolio._id]"
                      class="hidden"
                    />
                    <span
                      class="w-10 h-6 inline-block rounded-full transition-colors"
                      :class="portfolio.published ? 'bg-green-300' : 'bg-gray-200'"
                    >
                      <span
                        class="block w-4 h-4 bg-white rounded-full transform transition-transform m-1"
                        :style="{ transform: portfolio.published ? 'translateX(16px)' : 'translateX(0px)' }"
                      ></span>
                    </span>
                  </label>
                  <div class="flex items-center space-x-2">
                    <span :class="portfolio.published ? 'text-green-700' : 'text-yellow-700'" class="text-sm font-medium">
                      {{ portfolio.published ? 'Published' : 'Draft' }}
                    </span>
                    <span v-if="toggling[portfolio._id]" class="text-sm text-gray-500">Updating...</span>
                  </div>
                </div>
              </td>
              <td class="py-3 px-4 text-gray-500">{{ portfolio.viewCount }}</td>
              <td class="py-3 px-4 text-gray-500 text-sm">
                {{ new Date(portfolio.updatedAt).toLocaleDateString() }}
              </td>
              <td class="py-3 px-4">
                <div class="flex items-center space-x-2">
                  <button
                    @click="router.push(`/portfolios/${portfolio._id}/edit`)"
                    class="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded"
                    title="Edit"
                  >
                    <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <a
                    :href="`http://localhost:3000/p/${portfolio.slug}`"
                    target="_blank"
                    class="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded"
                    title="Preview"
                  >
                    <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                  <button
                    @click="portfolioToDelete = portfolio._id; showDeleteModal = true"
                    class="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded"
                    title="Delete"
                  >
                    <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div v-if="portfolioStore.pagination.totalPages > 1" class="mt-4 flex items-center justify-between">
        <p class="text-sm text-gray-500">
          Showing {{ (portfolioStore.pagination.page - 1) * portfolioStore.pagination.limit + 1 }} to
          {{ Math.min(portfolioStore.pagination.page * portfolioStore.pagination.limit, portfolioStore.pagination.total) }}
          of {{ portfolioStore.pagination.total }} results
        </p>
        <div class="flex space-x-2">
          <button
            v-for="page in portfolioStore.pagination.totalPages"
            :key="page"
            @click="changePage(page)"
            :class="[
              'px-3 py-1 rounded text-sm',
              page === portfolioStore.pagination.page
                ? 'bg-black text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
            ]"
          >
            {{ page }}
          </button>
        </div>
      </div>
    </div>

    <!-- Delete Modal -->
    <div
      v-if="showDeleteModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-xl p-6 max-w-md w-full mx-4">
        <h3 class="text-lg font-semibold text-gray-900 mb-2">Delete Portfolio</h3>
        <p class="text-gray-500 mb-6">
          Are you sure you want to delete this portfolio? This action cannot be undone.
        </p>
        <div class="flex justify-end space-x-3">
          <button
            @click="showDeleteModal = false; portfolioToDelete = null"
            class="btn btn-secondary"
          >
            Cancel
          </button>
          <button
            @click="handleDelete"
            class="btn btn-danger"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

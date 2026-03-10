<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { usePortfolioStore } from '@/store/portfolio.store'
import PortfolioForm from '@/components/PortfolioForm.vue'
import type { CreatePortfolioDto } from '@/api/portfolio.api'

const router = useRouter()
const route = useRoute()
const portfolioStore = usePortfolioStore()

const portfolioId = route.params.id as string

onMounted(async () => {
  await portfolioStore.fetchPortfolio(portfolioId)
})

const handleSubmit = async (data: CreatePortfolioDto) => {
  const result = await portfolioStore.updatePortfolio(portfolioId, data)
  if (result) {
    router.push('/portfolios')
  }
}

const handleCancel = () => {
  router.push('/portfolios')
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <button
          @click="router.push('/portfolios')"
          class="text-gray-500 hover:text-gray-700 mb-2 flex items-center"
        >
          <svg class="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Portfolios
        </button>
        <h1 class="text-2xl font-bold text-gray-900">Edit Portfolio</h1>
        <p class="text-gray-500">
          {{ portfolioStore.currentPortfolio?.fullName || 'Loading...' }}
        </p>
      </div>
      <a
        v-if="portfolioStore.currentPortfolio"
        :href="`http://localhost:3000/p/${portfolioStore.currentPortfolio.slug}`"
        target="_blank"
        class="btn btn-secondary"
      >
        Preview
      </a>
    </div>

    <div class="card">
      <div v-if="portfolioStore.loading && !portfolioStore.currentPortfolio" class="text-center py-8">
        <p class="text-gray-500">Loading portfolio...</p>
      </div>

      <div v-else-if="portfolioStore.error" class="text-center py-8">
        <p class="text-red-500">{{ portfolioStore.error }}</p>
      </div>

      <PortfolioForm
        v-else-if="portfolioStore.currentPortfolio"
        :portfolio="portfolioStore.currentPortfolio"
        :loading="portfolioStore.loading"
        @submit="handleSubmit"
        @cancel="handleCancel"
      />
    </div>
  </div>
</template>

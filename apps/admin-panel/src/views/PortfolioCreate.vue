<script setup lang="ts">
import { useRouter } from 'vue-router'
import { usePortfolioStore } from '@/store/portfolio.store'
import PortfolioForm from '@/components/PortfolioForm.vue'
import type { CreatePortfolioDto } from '@/api/portfolio.api'

const router = useRouter()
const portfolioStore = usePortfolioStore()

const handleSubmit = async (data: CreatePortfolioDto) => {
  const result = await portfolioStore.createPortfolio(data)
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
        <h1 class="text-2xl font-bold text-gray-900">Create Portfolio</h1>
        <p class="text-gray-500">Add a new NFC portfolio</p>
      </div>
    </div>

    <div class="card">
      <div v-if="portfolioStore.error" class="mb-4 p-4 bg-red-50 text-red-600 rounded-lg">
        {{ portfolioStore.error }}
      </div>

      <PortfolioForm
        :loading="portfolioStore.loading"
        @submit="handleSubmit"
        @cancel="handleCancel"
      />
    </div>
  </div>
</template>

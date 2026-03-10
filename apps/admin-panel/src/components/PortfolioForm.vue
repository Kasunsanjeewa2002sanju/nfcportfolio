<script setup lang="ts">
import { ref, watch } from 'vue'
import { usePortfolioStore } from '@/store/portfolio.store'
import type { Portfolio, CreatePortfolioDto, Experience, Service } from '@/api/portfolio.api'
import { uploadApi } from '@/api/upload.api'

const props = defineProps<{
  portfolio?: Portfolio
  loading?: boolean
}>()

const emit = defineEmits<{
  (e: 'submit', data: CreatePortfolioDto): void
  (e: 'cancel'): void
}>()

const activeTab = ref('profile')

const tabs = [
  { id: 'profile', name: 'Profile' },
  { id: 'contact', name: 'Contact' },
  { id: 'links', name: 'Links' },
  { id: 'experience', name: 'Experience' },
  { id: 'skills', name: 'Skills & Services' },
  { id: 'media', name: 'Media' },
]

// Form data
const form = ref<CreatePortfolioDto>({
  fullName: '',
  slug: '',
  roleTitle: '',
  company: '',
  bio: '',
  about: '',
  phone: '',
  whatsappNumber: '',
  email: '',
  location: '',
  websiteUrl: '',
  facebookUrl: '',
  instagramUrl: '',
  linkedinUrl: '',
  githubUrl: '',
  tiktokUrl: '',
  avatarUrl: '',
  coverUrl: '',
  gallery: [],
  experience: [],
  skills: [],
  services: [],
  theme: 'modern-dark',
  published: false,
})

// Initialize form with existing data
watch(() => props.portfolio, (portfolio) => {
  if (portfolio) {
    form.value = {
      fullName: portfolio.fullName,
      slug: portfolio.slug,
      roleTitle: portfolio.roleTitle || '',
      company: portfolio.company || '',
      bio: portfolio.bio || '',
      about: portfolio.about || '',
      phone: portfolio.phone || '',
      whatsappNumber: portfolio.whatsappNumber || '',
      email: portfolio.email || '',
      location: portfolio.location || '',
      websiteUrl: portfolio.websiteUrl || '',
      facebookUrl: portfolio.facebookUrl || '',
      instagramUrl: portfolio.instagramUrl || '',
      linkedinUrl: portfolio.linkedinUrl || '',
      githubUrl: portfolio.githubUrl || '',
      tiktokUrl: portfolio.tiktokUrl || '',
      avatarUrl: portfolio.avatarUrl || '',
      coverUrl: portfolio.coverUrl || '',
      gallery: portfolio.gallery || [],
      experience: portfolio.experience || [],
      skills: portfolio.skills || [],
      services: portfolio.services || [],
      theme: portfolio.theme || 'modern-dark',
      published: portfolio.published,
    }
  }
}, { immediate: true })

// Skills management
const newSkill = ref('')

const addSkill = () => {
  if (newSkill.value.trim() && !form.value.skills?.includes(newSkill.value.trim())) {
    form.value.skills = [...(form.value.skills || []), newSkill.value.trim()]
    newSkill.value = ''
  }
}

const removeSkill = (index: number) => {
  form.value.skills?.splice(index, 1)
}

// Experience management
const addExperience = () => {
  const newExp: Experience = {
    company: '',
    title: '',
    startDate: new Date().toISOString().split('T')[0],
    isCurrent: false,
    highlights: [],
  }
  form.value.experience = [...(form.value.experience || []), newExp]
}

const removeExperience = (index: number) => {
  form.value.experience?.splice(index, 1)
}

// Service management
const addService = () => {
  const newService: Service = {
    name: '',
    description: '',
  }
  form.value.services = [...(form.value.services || []), newService]
}

const removeService = (index: number) => {
  form.value.services?.splice(index, 1)
}

// Highlight management
const addHighlight = (expIndex: number) => {
  if (form.value.experience && form.value.experience[expIndex]) {
    form.value.experience[expIndex].highlights.push('')
  }
}

const removeHighlight = (expIndex: number, hlIndex: number) => {
  if (form.value.experience && form.value.experience[expIndex]) {
    form.value.experience[expIndex].highlights.splice(hlIndex, 1)
  }
}

// File upload states
const avatarUploading = ref(false)
const coverUploading = ref(false)
const uploadError = ref('')

// Status toggle
const portfolioStore = usePortfolioStore()
const statusToggling = ref(false)

const handleStatusToggle = async () => {
  // If editing existing portfolio, toggle via API immediately
  if (!props.portfolio) {
    // For new portfolio, just toggle the local form value
    form.value.published = !form.value.published
    return
  }

  try {
    statusToggling.value = true
    uploadError.value = ''
    const id = props.portfolio._id
    const newState = !form.value.published
    const ok = await portfolioStore.togglePublish(id, newState)
    if (ok) {
      form.value.published = newState
    } else {
      uploadError.value = portfolioStore.error || 'Failed to update status'
    }
  } catch (err) {
    uploadError.value = err instanceof Error ? err.message : 'Failed to update status'
  } finally {
    statusToggling.value = false
  }
}

// Upload methods
const uploadAvatar = async (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return

  try {
    avatarUploading.value = true
    uploadError.value = ''
    const response = await uploadApi.uploadImage(file)
    form.value.avatarUrl = response.data.url
  } catch (error) {
    uploadError.value = error instanceof Error ? error.message : 'Upload failed'
  } finally {
    avatarUploading.value = false
    target.value = ''
  }
}

const uploadCover = async (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return

  try {
    coverUploading.value = true
    uploadError.value = ''
    const response = await uploadApi.uploadImage(file)
    form.value.coverUrl = response.data.url
  } catch (error) {
    uploadError.value = error instanceof Error ? error.message : 'Upload failed'
  } finally {
    coverUploading.value = false
    target.value = ''
  }
}

const handleSubmit = () => {
  emit('submit', form.value)
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <!-- Tabs -->
    <div class="border-b border-gray-200">
      <nav class="flex space-x-8">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          type="button"
          @click="activeTab = tab.id"
          :class="[
            'py-3 px-1 border-b-2 font-medium text-sm transition-colors',
            activeTab === tab.id
              ? 'border-black text-black'
              : 'border-transparent text-gray-500 hover:text-gray-700',
          ]"
        >
          {{ tab.name }}
        </button>
      </nav>
    </div>

    <!-- Profile Tab -->
    <div v-show="activeTab === 'profile'" class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="label">Full Name *</label>
          <input
            v-model="form.fullName"
            type="text"
            required
            class="input"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label class="label">Slug (URL path)</label>
          <input
            v-model="form.slug"
            type="text"
            class="input"
            placeholder="john-doe"
          />
          <p class="mt-1 text-xs text-gray-500">Leave empty to auto-generate</p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="label">Role/Title</label>
          <input
            v-model="form.roleTitle"
            type="text"
            class="input"
            placeholder="Founder / Software Engineer"
          />
        </div>
        <div>
          <label class="label">Company</label>
          <input
            v-model="form.company"
            type="text"
            class="input"
            placeholder="Acme Inc."
          />
        </div>
      </div>

      <div>
        <label class="label">Short Bio</label>
        <input
          v-model="form.bio"
          type="text"
          class="input"
          placeholder="A brief tagline about yourself"
        />
      </div>

      <div>
        <label class="label">About (Long Description)</label>
        <textarea
          v-model="form.about"
          rows="5"
          class="input"
          placeholder="Tell your story..."
        ></textarea>
      </div>
    </div>

    <!-- Contact Tab -->
    <div v-show="activeTab === 'contact'" class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="label">Phone Number</label>
          <input
            v-model="form.phone"
            type="tel"
            class="input"
            placeholder="+94771234567"
          />
        </div>
        <div>
          <label class="label">WhatsApp Number</label>
          <input
            v-model="form.whatsappNumber"
            type="tel"
            class="input"
            placeholder="+94771234567"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="label">Email</label>
          <input
            v-model="form.email"
            type="email"
            class="input"
            placeholder="john@example.com"
          />
        </div>
        <div>
          <label class="label">Location</label>
          <input
            v-model="form.location"
            type="text"
            class="input"
            placeholder="Colombo, Sri Lanka"
          />
        </div>
      </div>
    </div>

    <!-- Links Tab -->
    <div v-show="activeTab === 'links'" class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="label">Website URL</label>
          <input
            v-model="form.websiteUrl"
            type="url"
            class="input"
            placeholder="https://yourwebsite.com"
          />
        </div>
        <div>
          <label class="label">LinkedIn URL</label>
          <input
            v-model="form.linkedinUrl"
            type="url"
            class="input"
            placeholder="https://linkedin.com/in/username"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="label">Facebook URL</label>
          <input
            v-model="form.facebookUrl"
            type="url"
            class="input"
            placeholder="https://facebook.com/username"
          />
        </div>
        <div>
          <label class="label">Instagram URL</label>
          <input
            v-model="form.instagramUrl"
            type="url"
            class="input"
            placeholder="https://instagram.com/username"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="label">GitHub URL</label>
          <input
            v-model="form.githubUrl"
            type="url"
            class="input"
            placeholder="https://github.com/username"
          />
        </div>
        <div>
          <label class="label">TikTok URL</label>
          <input
            v-model="form.tiktokUrl"
            type="url"
            class="input"
            placeholder="https://tiktok.com/@username"
          />
        </div>
      </div>
    </div>

    <!-- Experience Tab -->
    <div v-show="activeTab === 'experience'" class="space-y-6">
      <div class="flex justify-between items-center">
        <h3 class="text-lg font-medium">Experience</h3>
        <button
          type="button"
          @click="addExperience"
          class="btn btn-secondary"
        >
          + Add Experience
        </button>
      </div>

      <div
        v-for="(exp, index) in form.experience"
        :key="index"
        class="border border-gray-200 rounded-lg p-4 space-y-4"
      >
        <div class="flex justify-between items-start">
          <h4 class="font-medium">Experience #{{ index + 1 }}</h4>
          <button
            type="button"
            @click="removeExperience(index)"
            class="text-red-500 hover:text-red-700"
          >
            Remove
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="label">Company</label>
            <input
              v-model="exp.company"
              type="text"
              class="input"
              placeholder="Company Name"
            />
          </div>
          <div>
            <label class="label">Title</label>
            <input
              v-model="exp.title"
              type="text"
              class="input"
              placeholder="Your Role"
            />
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="label">Start Date</label>
            <input
              v-model="exp.startDate"
              type="date"
              class="input"
            />
          </div>
          <div>
            <label class="label">End Date</label>
            <input
              v-model="exp.endDate"
              type="date"
              class="input"
              :disabled="exp.isCurrent"
            />
          </div>
          <div class="flex items-end pb-2">
            <label class="flex items-center space-x-2">
              <input
                v-model="exp.isCurrent"
                type="checkbox"
                class="w-4 h-4"
              />
              <span class="text-sm text-gray-700">Currently working here</span>
            </label>
          </div>
        </div>

        <div>
          <div class="flex justify-between items-center mb-2">
            <label class="label mb-0">Highlights</label>
            <button
              type="button"
              @click="addHighlight(index)"
              class="text-sm text-blue-600 hover:text-blue-800"
            >
              + Add Highlight
            </button>
          </div>
          <div
            v-for="(_, hlIndex) in exp.highlights"
            :key="hlIndex"
            class="flex items-center space-x-2 mb-2"
          >
            <input
              v-model="exp.highlights[hlIndex]"
              type="text"
              class="input"
              placeholder="Achievement or responsibility"
            />
            <button
              type="button"
              @click="removeHighlight(index, hlIndex)"
              class="text-red-500 hover:text-red-700"
            >
              ×
            </button>
          </div>
        </div>
      </div>

      <div v-if="!form.experience?.length" class="text-center py-8 text-gray-500">
        No experience added yet. Click "Add Experience" to get started.
      </div>
    </div>

    <!-- Skills & Services Tab -->
    <div v-show="activeTab === 'skills'" class="space-y-8">
      <!-- Skills -->
      <div>
        <h3 class="text-lg font-medium mb-4">Skills</h3>
        <div class="flex items-center space-x-2 mb-4">
          <input
            v-model="newSkill"
            type="text"
            class="input"
            placeholder="Add a skill"
            @keyup.enter="addSkill"
          />
          <button
            type="button"
            @click="addSkill"
            class="btn btn-secondary"
          >
            Add
          </button>
        </div>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="(skill, index) in form.skills"
            :key="index"
            class="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100"
          >
            {{ skill }}
            <button
              type="button"
              @click="removeSkill(index)"
              class="ml-2 text-gray-500 hover:text-red-500"
            >
              ×
            </button>
          </span>
        </div>
      </div>

      <!-- Services -->
      <div>
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-lg font-medium">Services</h3>
          <button
            type="button"
            @click="addService"
            class="btn btn-secondary"
          >
            + Add Service
          </button>
        </div>

        <div
          v-for="(service, index) in form.services"
          :key="index"
          class="border border-gray-200 rounded-lg p-4 mb-4"
        >
          <div class="flex justify-between items-start mb-4">
            <h4 class="font-medium">Service #{{ index + 1 }}</h4>
            <button
              type="button"
              @click="removeService(index)"
              class="text-red-500 hover:text-red-700"
            >
              Remove
            </button>
          </div>

          <div class="grid grid-cols-1 gap-4">
            <div>
              <label class="label">Service Name</label>
              <input
                v-model="service.name"
                type="text"
                class="input"
                placeholder="Web Development"
              />
            </div>
            <div>
              <label class="label">Description</label>
              <textarea
                v-model="service.description"
                rows="2"
                class="input"
                placeholder="Brief description of this service"
              ></textarea>
            </div>
          </div>
        </div>

        <div v-if="!form.services?.length" class="text-center py-8 text-gray-500">
          No services added yet. Click "Add Service" to get started.
        </div>
      </div>
    </div>

    <!-- Media Tab -->
    <div v-show="activeTab === 'media'" class="space-y-6">
      <!-- Error message -->
      <div v-if="uploadError" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
        {{ uploadError }}
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Avatar Section -->
        <div>
          <label class="label">Avatar</label>
          <div class="space-y-3">
            <!-- URL Input -->
            <div>
              <label class="text-xs text-gray-500">Enter URL</label>
              <input
                v-model="form.avatarUrl"
                type="url"
                class="input"
                placeholder="https://example.com/avatar.jpg"
              />
            </div>
            
            <!-- OR separator -->
            <div class="text-center text-xs text-gray-400">OR</div>
            
            <!-- File Upload -->
            <div>
              <label class="text-xs text-gray-500">Upload from device</label>
              <div class="flex items-center space-x-2">
                <input
                  type="file"
                  accept="image/*"
                  @change="uploadAvatar"
                  :disabled="avatarUploading"
                  class="hidden"
                  id="avatar-upload"
                />
                <label
                  for="avatar-upload"
                  class="btn btn-secondary cursor-pointer"
                  :class="{ 'opacity-50 cursor-not-allowed': avatarUploading }"
                >
                  {{ avatarUploading ? 'Uploading...' : 'Choose Avatar' }}
                </label>
              </div>
            </div>
          </div>
          
          <!-- Preview -->
          <div v-if="form.avatarUrl" class="mt-3">
            <img
              :src="form.avatarUrl"
              class="w-20 h-20 rounded-full object-cover"
              @error="(e: Event) => (e.target as HTMLImageElement).style.display = 'none'"
            />
          </div>
        </div>
        
        <!-- Cover Image Section -->
        <div>
          <label class="label">Cover Image</label>
          <div class="space-y-3">
            <!-- URL Input -->
            <div>
              <label class="text-xs text-gray-500">Enter URL</label>
              <input
                v-model="form.coverUrl"
                type="url"
                class="input"
                placeholder="https://example.com/cover.jpg"
              />
            </div>
            
            <!-- OR separator -->
            <div class="text-center text-xs text-gray-400">OR</div>
            
            <!-- File Upload -->
            <div>
              <label class="text-xs text-gray-500">Upload from device</label>
              <div class="flex items-center space-x-2">
                <input
                  type="file"
                  accept="image/*"
                  @change="uploadCover"
                  :disabled="coverUploading"
                  class="hidden"
                  id="cover-upload"
                />
                <label
                  for="cover-upload"
                  class="btn btn-secondary cursor-pointer"
                  :class="{ 'opacity-50 cursor-not-allowed': coverUploading }"
                >
                  {{ coverUploading ? 'Uploading...' : 'Choose Cover' }}
                </label>
              </div>
            </div>
          </div>
          
          <!-- Preview -->
          <div v-if="form.coverUrl" class="mt-3">
            <img
              :src="form.coverUrl"
              class="w-full h-20 object-cover rounded"
              @error="(e: Event) => (e.target as HTMLImageElement).style.display = 'none'"
            />
          </div>
        </div>
      </div>

      <div>
        <label class="label">Theme</label>
        <select v-model="form.theme" class="input">
          <option value="modern-dark">Modern Dark</option>
          <option value="minimal-light">Minimal Light</option>
          <option value="professional">Professional</option>
        </select>
      </div>

      <div class="flex items-center space-x-4">
        <div class="flex items-center space-x-3">
          <div class="relative inline-block w-12 align-middle select-none">
            <input
              type="checkbox"
              :checked="form.published"
              @change="handleStatusToggle"
              class="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
              :disabled="statusToggling"
            />
            <span
              class="toggle-label block overflow-hidden h-6 rounded-full bg-gray-200 cursor-pointer"
              :class="{ 'bg-green-400': form.published }">
            </span>
          </div>
          <div>
            <p class="text-sm font-medium text-gray-900">Status</p>
            <p class="text-sm text-gray-500">{{ form.published ? 'Active (Public)' : 'Inactive (Private)' }}</p>
          </div>
        </div>
        <div>
          <button
            type="button"
            @click="handleStatusToggle"
            :disabled="statusToggling"
            class="btn btn-outline"
          >
            {{ statusToggling ? 'Updating...' : (form.published ? 'Deactivate' : 'Activate') }}
          </button>
        </div>
      </div>
    </div>

    <!-- Actions -->
    <div class="flex justify-end space-x-4 pt-6 border-t">
      <button
        type="button"
        @click="emit('cancel')"
        class="btn btn-secondary"
      >
        Cancel
      </button>
      <button
        type="submit"
        :disabled="loading"
        class="btn btn-primary"
      >
        {{ loading ? 'Saving...' : (props.portfolio ? 'Update Portfolio' : 'Create Portfolio') }}
      </button>
    </div>
  </form>
</template>

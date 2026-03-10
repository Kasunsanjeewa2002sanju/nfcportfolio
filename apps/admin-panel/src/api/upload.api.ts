import http from './http'

export interface UploadResponse {
  success: boolean
  data: {
    url: string
    filename: string
  }
}

export const uploadApi = {
  uploadFile: (file: File): Promise<UploadResponse> => {
    const formData = new FormData()
    formData.append('file', file)

    return http.post<UploadResponse>('/admin/uploads/file', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  },

  uploadImage: (file: File): Promise<UploadResponse> => {
    if (!file.type.startsWith('image/')) {
      throw new Error('Please select a valid image file')
    }

    const maxSize = 5 * 1024 * 1024 // 5MB
    if (file.size > maxSize) {
      throw new Error('Image size must be less than 5MB')
    }

    return uploadApi.uploadFile(file)
  },
}
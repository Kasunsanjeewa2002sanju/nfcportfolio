import http from './http'

export interface LoginCredentials {
  email: string
  password: string
}

export interface AuthResponse {
  success: boolean
  data: {
    accessToken: string
    refreshToken: string
    user: {
      id: string
      email: string
      name: string
      role: string
    }
  }
}

export const authApi = {
  login: (credentials: LoginCredentials) => {
    return http.post<AuthResponse>('/auth/login', credentials)
  },

  refresh: (refreshToken: string) => {
    return http.post<AuthResponse>('/auth/refresh', { refreshToken })
  },

  logout: () => {
    return http.post('/auth/logout')
  },
}

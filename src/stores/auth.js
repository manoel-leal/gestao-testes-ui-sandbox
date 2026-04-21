import { defineStore } from 'pinia'
import { authService } from '../services'

const getStoredUser = () => {
  try {
    const user = localStorage.getItem('user')
    return user ? JSON.parse(user) : null
  } catch {
    return null
  }
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: getStoredUser(),
    token: localStorage.getItem('token') || null,
    loading: false,
    error: null
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    isAdmin: (state) => state.user?.role === 'ADMIN',
    isLider: (state) => state.user?.role === 'LIDER',
    canManagePlanos: (state) => ['ADMIN', 'LIDER'].includes(state.user?.role)
  },

  actions: {
    async login(username, senha) {
      this.loading = true
      this.error = null
      try {
        const response = await authService.login(username, senha)
        this.token = response.token
        localStorage.setItem('token', response.token)
        
        const payload = JSON.parse(atob(response.token.split('.')[1]))
        this.user = {
          id: payload.id,
          username: payload.username,
          role: payload.role,
          nome: payload.nome,
          sobrenome: payload.sobrenome
        }
        localStorage.setItem('user', JSON.stringify(this.user))
        return true
      } catch (error) {
        this.error = error.response?.data?.error || 'Erro ao fazer login'
        return false
      } finally {
        this.loading = false
      }
    },

    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  }
})
// src/stores/authStore.js
import { defineStore } from 'pinia'
import { loginWithGoogle, logoutFirebase } from '../services/authService'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    isAuthenticated: false,
  }),
  actions: {
    async login() {
      try {
        const userData = await loginWithGoogle()
        this.user = userData
        this.isAuthenticated = true
      } catch (error) {
        console.error('Erro ao fazer login com Google:', error)
        throw error
      }
    },
    async logout() {
      try {
        await logoutFirebase()
      } finally {
        this.user = null
        this.isAuthenticated = false
      }
    },
  },
})

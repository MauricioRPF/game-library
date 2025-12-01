<template>
  <div class="login-container">
    <v-card class="login-card">
      <div class="login-header">
        <v-icon icon="mdi-controller" size="x-large" class="login-icon" />
        <h1 class="login-title">Bem-vindo ao GameVault</h1>
        <p class="login-subtitle">Sua biblioteca de jogos pessoal</p>
      </div>

      <v-card-text class="login-content">
        <p class="login-description">
          Entre com sua conta Google para acessar e gerenciar sua coleção de jogos.
        </p>

        <v-btn 
          color="primary" 
          size="x-large" 
          class="login-btn mt-6"
          :loading="loading" 
          @click="handleLogin"
        >
          <v-icon icon="mdi-google" class="mr-2" />
          Entrar com Google
        </v-btn>

        <v-alert
          v-if="error"
          type="error"
          class="mt-4"
          density="comfortable"
        >
          {{ error }}
        </v-alert>
      </v-card-text>

      <div class="login-features">
        <div class="feature-item">
          <v-icon icon="mdi-cloud" color="#00d4ff" />
          <span>Salve na nuvem</span>
        </div>
        <div class="feature-item">
          <v-icon icon="mdi-cellphone" color="#00d4ff" />
          <span>Acesse de qualquer lugar</span>
        </div>
        <div class="feature-item">
          <v-icon icon="mdi-shield" color="#00d4ff" />
          <span>Seguro e privado</span>
        </div>
      </div>
    </v-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const loading = ref(false)
const error = ref('')

const handleLogin = async () => {
  error.value = ''
  loading.value = true
  try {
    await authStore.login()
    router.push('/')
  } catch (err) {
    error.value = 'Falha ao autenticar. Tente novamente.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  padding: 20px;
}

.login-card {
  background: rgba(255, 255, 255, 0.05) !important;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 40px;
  max-width: 480px;
  width: 100%;
  text-align: center;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.login-header {
  margin-bottom: 32px;
}

.login-icon {
  color: #00d4ff;
  margin-bottom: 16px;
}

.login-title {
  font-family: 'Orbitron', sans-serif;
  font-size: 2rem;
  font-weight: 700;
  background: linear-gradient(45deg, #00d4ff, #0099ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 8px;
}

.login-subtitle {
  color: #ccc;
  font-size: 1.1rem;
}

.login-content {
  padding: 0 !important;
}

.login-description {
  color: #aaa;
  font-size: 1rem;
  line-height: 1.6;
}

.login-btn {
  background: linear-gradient(45deg, #00d4ff, #0099ff) !important;
  color: white !important;
  border-radius: 12px;
  padding: 20px 32px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  width: 100%;
}

.login-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 25px rgba(0, 212, 255, 0.4);
}

.login-features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-top: 32px;
  padding-top: 32px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.feature-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: #ccc;
  font-size: 0.9rem;
  text-align: center;
}
</style>
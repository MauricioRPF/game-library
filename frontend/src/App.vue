<template>
  <v-app class="game-library-app">
    <!-- Modern Gaming Header -->
    <v-app-bar app color="dark" dark flat class="game-header">
      <v-container class="d-flex align-center">
        <!-- Logo/Brand -->
        <div class="brand-section">
          <v-icon icon="mdi-controller" size="large" class="brand-icon" />
          <v-app-bar-title class="brand-title">GameVault</v-app-bar-title>
        </div>

        <v-spacer />

        <!-- Navigation -->
        <nav class="nav-links">
          <RouterLink v-if="isAuthenticated" to="/" class="nav-link">
            <v-icon icon="mdi-home" class="mr-1" />
            Início
          </RouterLink>
          <RouterLink v-if="isAuthenticated" to="/jogos" class="nav-link">
            <v-icon icon="mdi-gamepad" class="mr-1" />
            Meus Jogos
          </RouterLink>
        </nav>

        <v-spacer />

        <!-- User Section -->
        <div class="user-section">
          <RouterLink v-if="!isAuthenticated" to="/login" class="login-btn">
            <v-icon icon="mdi-account" class="mr-1" />
            Entrar
          </RouterLink>

          <div v-if="isAuthenticated" class="user-info">
            <v-avatar size="32" class="user-avatar mr-2">
              <v-img v-if="user?.avatar" :src="user.avatar" />
              <v-icon v-else icon="mdi-account" />
            </v-avatar>
            <span class="user-name">{{ user?.name }}</span>
            <v-btn 
              size="small" 
              variant="text" 
              @click="handleLogout" 
              class="logout-btn ml-3"
            >
              <v-icon icon="mdi-logout" />
            </v-btn>
          </div>
        </div>
      </v-container>
    </v-app-bar>

    <!-- Main Content -->
    <v-main class="app-main">
      <v-container fluid class="page-container">
        <RouterView />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from './stores/authStore'

const authStore = useAuthStore()

const isAuthenticated = computed(() => authStore.isAuthenticated)
const user = computed(() => authStore.user)

const handleLogout = () => {
  authStore.logout()
}
</script>

<style scoped>
.game-library-app {
  background: linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #16213e 100%);
  min-height: 100vh;
}

.game-header {
  background: rgba(0, 0, 0, 0.9) !important;
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.brand-section {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-icon {
  color: #00d4ff;
}

.brand-title {
  font-family: 'Orbitron', sans-serif;
  font-weight: 700;
  font-size: 1.5rem;
  background: linear-gradient(45deg, #00d4ff, #0099ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav-links {
  display: flex;
  gap: 24px;
}

.nav-link {
  display: flex;
  align-items: center;
  padding: 8px 16px;
  border-radius: 8px;
  transition: all 0.3s ease;
  color: #ccc;
  text-decoration: none;
  font-weight: 500;
}

.nav-link:hover {
  background: rgba(0, 212, 255, 0.1);
  color: #00d4ff;
  transform: translateY(-2px);
}

.nav-link.router-link-active {
  background: rgba(0, 212, 255, 0.2);
  color: #00d4ff;
  box-shadow: 0 4px 12px rgba(0, 212, 255, 0.3);
}

.user-section {
  display: flex;
  align-items: center;
}

.login-btn {
  display: flex;
  align-items: center;
  padding: 10px 20px;
  background: linear-gradient(45deg, #00d4ff, #0099ff);
  border-radius: 25px;
  color: white;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.login-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 212, 255, 0.4);
}

.user-info {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.05);
  padding: 8px 16px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.user-avatar {
  border: 2px solid #00d4ff;
}

.user-name {
  font-weight: 500;
  color: #fff;
}

.logout-btn {
  color: #ff6b6b !important;
}

.app-main {
  background: transparent;
}

.page-container {
  max-width: 1400px;
  padding: 24px;
}

/* Scrollbar Styling */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(45deg, #00d4ff, #0099ff);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(45deg, #0099ff, #00d4ff);
}
</style>
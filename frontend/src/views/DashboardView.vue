<template>
  <div class="dashboard-container">
    <!-- Header Section -->
    <div class="dashboard-header">
      <div class="header-content">
        <h1 class="page-title">
          <v-icon icon="mdi-gamepad" class="title-icon" />
          Minha Biblioteca
        </h1>
        <p class="page-subtitle">
          Gerencie sua coleção pessoal de jogos
        </p>
      </div>
      
      <v-btn 
        color="primary" 
        size="large" 
        class="add-game-btn"
        @click="openCreateDialog"
      >
        <v-icon icon="mdi-plus" class="mr-2" />
        Adicionar Jogo
      </v-btn>
    </div>

    <!-- Stats Cards -->
    <div class="stats-grid">
      <v-card class="stat-card">
        <div class="stat-content">
          <v-icon icon="mdi-gamepad-variant" color="#00d4ff" size="large" />
          <div class="stat-info">
            <div class="stat-number">{{ games.length }}</div>
            <div class="stat-label">Total de Jogos</div>
          </div>
        </div>
      </v-card>

      <v-card class="stat-card">
        <div class="stat-content">
          <v-icon icon="mdi-play" color="#4ade80" size="large" />
          <div class="stat-info">
            <div class="stat-number">{{ playingCount }}</div>
            <div class="stat-label">Jogando Agora</div>
          </div>
        </div>
      </v-card>

      <v-card class="stat-card">
        <div class="stat-content">
          <v-icon icon="mdi-check" color="#f59e0b" size="large" />
          <div class="stat-info">
            <div class="stat-number">{{ completedCount }}</div>
            <div class="stat-label">Finalizados</div>
          </div>
        </div>
      </v-card>
    </div>

    <!-- Games Table -->
    <v-card class="games-table-card">
      <v-card-text>
        <v-alert
          v-if="loadError"
          type="error"
          class="mb-4"
          density="comfortable"
        >
          {{ loadError }}
        </v-alert>

        <div v-if="loading" class="loading-state">
          <v-progress-circular indeterminate color="#00d4ff" size="64" />
          <p class="loading-text">Carregando sua biblioteca...</p>
        </div>

        <div v-else-if="games.length === 0" class="empty-state">
          <v-icon icon="mdi-gamepad-off" size="x-large" />
          <h3>Sua biblioteca está vazia</h3>
          <p>Adicione seu primeiro jogo para começar</p>
          <v-btn color="primary" @click="openCreateDialog">
            Adicionar Primeiro Jogo
          </v-btn>
        </div>

        <div v-else class="table-container">
          <table class="games-table">
            <thead>
              <tr>
                <th>Título</th>
                <th>Plataforma</th>
                <th>Gênero</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="game in games" :key="game.id" class="game-row">
                <td class="game-title">
                  <v-icon icon="mdi-gamepad" class="mr-2" />
                  {{ game.title }}
                </td>
                <td>
                  <v-chip variant="outlined" size="small">
                    {{ game.platform }}
                  </v-chip>
                </td>
                <td>
                  <v-chip variant="flat" color="primary" size="small">
                    {{ game.genre }}
                  </v-chip>
                </td>
                <td>
                  <v-chip 
                    :color="getStatusColor(game.status)" 
                    variant="flat" 
                    size="small"
                  >
                    {{ game.status }}
                  </v-chip>
                </td>
                <td class="actions-cell">
                  <v-btn
                    size="small"
                    variant="text"
                    icon
                    @click="openEditDialog(game)"
                    class="action-btn"
                  >
                    <v-icon icon="mdi-pencil" />
                  </v-btn>
                  <v-btn
                    size="small"
                    variant="text"
                    icon
                    @click="handleDelete(game.id)"
                    class="action-btn delete-btn"
                  >
                    <v-icon icon="mdi-delete" />
                  </v-btn>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </v-card-text>
    </v-card>

    <!-- Create/Edit Dialog -->
    <v-dialog v-model="dialog" max-width="500" persistent>
      <v-card class="game-dialog">
        <v-card-title class="dialog-title">
          <v-icon :icon="isEditing ? 'mdi-pencil' : 'mdi-plus'" class="mr-2" />
          {{ isEditing ? 'Editar Jogo' : 'Adicionar Novo Jogo' }}
        </v-card-title>

        <v-card-text class="dialog-content">
          <v-alert
            v-if="formError"
            type="error"
            class="mb-4"
            density="comfortable"
          >
            {{ formError }}
          </v-alert>

          <v-text-field
            v-model="form.title"
            label="Título do Jogo"
            placeholder="Ex: The Legend of Zelda"
            required
            class="form-field"
            variant="outlined"
          />

          <v-text-field
            v-model="form.platform"
            label="Plataforma"
            placeholder="PC, PS5, Xbox Series X, Switch..."
            required
            class="form-field"
            variant="outlined"
          />

          <v-text-field
            v-model="form.genre"
            label="Gênero"
            placeholder="RPG, Ação, Aventura, FPS..."
            required
            class="form-field"
            variant="outlined"
          />

          <v-select
            v-model="form.status"
            :items="statusOptions"
            label="Status"
            required
            class="form-field"
            variant="outlined"
          />
        </v-card-text>

        <v-card-actions class="dialog-actions">
          <v-btn variant="outlined" @click="closeDialog" class="cancel-btn">
            Cancelar
          </v-btn>
          <v-btn
            color="primary"
            :loading="saving"
            @click="handleSave"
            class="save-btn"
          >
            <v-icon icon="mdi-content-save" class="mr-2" />
            {{ isEditing ? 'Atualizar' : 'Salvar' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import {
  fetchGames,
  createGame,
  updateGame,
  deleteGame,
} from '../services/gamesService'

const games = ref([])
const loading = ref(false)
const loadError = ref('')

const dialog = ref(false)
const isEditing = ref(false)
const saving = ref(false)
const formError = ref('')

const form = ref({
  id: null,
  title: '',
  platform: '',
  genre: '',
  status: '',
})

const statusOptions = [
  'Não iniciado',
  'Jogando',
  'Finalizado',
]

// Computed properties for stats
const playingCount = computed(() => 
  games.value.filter(game => game.status === 'Jogando').length
)

const completedCount = computed(() => 
  games.value.filter(game => game.status === 'Finalizado').length
)

function getStatusColor(status) {
  const colors = {
    'Não iniciado': 'grey',
    'Jogando': 'green',
    'Finalizado': 'orange'
  }
  return colors[status] || 'grey'
}

async function loadGames() {
  loading.value = true
  loadError.value = ''
  try {
    games.value = await fetchGames()
  } catch (error) {
    console.error('Erro ao carregar jogos:', error)
    loadError.value = 'Erro ao carregar jogos. Tente novamente mais tarde.'
  } finally {
    loading.value = false
  }
}

function resetForm() {
  form.value = {
    id: null,
    title: '',
    platform: '',
    genre: '',
    status: '',
  }
  formError.value = ''
}

function openCreateDialog() {
  resetForm()
  isEditing.value = false
  dialog.value = true
}

function openEditDialog(game) {
  form.value = { ...game }
  isEditing.value = true
  formError.value = ''
  dialog.value = true
}

function closeDialog() {
  dialog.value = false
}

async function handleSave() {
  formError.value = ''

  if (
    !form.value.title ||
    !form.value.platform ||
    !form.value.genre ||
    !form.value.status
  ) {
    formError.value = 'Preencha todos os campos obrigatórios.'
    return
  }

  saving.value = true
  try {
    if (isEditing.value && form.value.id) {
      await updateGame(form.value.id, {
        title: form.value.title,
        platform: form.value.platform,
        genre: form.value.genre,
        status: form.value.status,
      })
    } else {
      await createGame({
        title: form.value.title,
        platform: form.value.platform,
        genre: form.value.genre,
        status: form.value.status,
      })
    }

    dialog.value = false
    await loadGames()
  } catch (error) {
    console.error('Erro ao salvar jogo:', error)
    formError.value = 'Erro ao salvar jogo. Tente novamente.'
  } finally {
    saving.value = false
  }
}

async function handleDelete(id) {
  const confirmar = window.confirm('Tem certeza que deseja excluir este jogo?')
  if (!confirmar) return

  try {
    await deleteGame(id)
    await loadGames()
  } catch (error) {
    console.error('Erro ao excluir jogo:', error)
    loadError.value = 'Erro ao excluir jogo. Tente novamente.'
  }
}

onMounted(() => {
  loadGames()
})
</script>

<style scoped>
.dashboard-container {
  max-width: 1200px;
  margin: 0 auto;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 32px;
}

.header-content {
  flex: 1;
}

.page-title {
  font-family: 'Orbitron', sans-serif;
  font-size: 2.5rem;
  font-weight: 700;
  background: linear-gradient(45deg, #00d4ff, #0099ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.title-icon {
  color: #00d4ff;
}

.page-subtitle {
  color: #ccc;
  font-size: 1.1rem;
}

.add-game-btn {
  background: linear-gradient(45deg, #00d4ff, #0099ff) !important;
  color: white !important;
  border-radius: 12px;
  padding: 12px 24px;
  font-weight: 600;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 32px;
}

.stat-card {
  background: rgba(255, 255, 255, 0.05) !important;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 24px;
}

.stat-content {
  display: flex;
  align-items: center;
  gap: 16px;
}

.stat-number {
  font-size: 2rem;
  font-weight: 700;
  color: #fff;
}

.stat-label {
  color: #ccc;
  font-size: 0.9rem;
}

.games-table-card {
  background: rgba(255, 255, 255, 0.05) !important;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  overflow: hidden;
}

.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 64px;
  color: #ccc;
}

.loading-text {
  margin-top: 16px;
  font-size: 1.1rem;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 64px;
  text-align: center;
  color: #ccc;
}

.empty-state h3 {
  color: #fff;
  margin: 16px 0 8px;
}

.table-container {
  overflow-x: auto;
}

.games-table {
  width: 100%;
  border-collapse: collapse;
}

.games-table th {
  background: rgba(0, 212, 255, 0.1);
  color: #00d4ff;
  font-weight: 600;
  padding: 16px;
  text-align: left;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.games-table td {
  padding: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  color: #fff;
}

.game-row:hover {
  background: rgba(255, 255, 255, 0.02);
}

.game-title {
  font-weight: 500;
  color: #fff;
}

.actions-cell {
  white-space: nowrap;
}

.action-btn {
  color: #00d4ff !important;
}

.delete-btn {
  color: #ff6b6b !important;
}

.game-dialog {
  background: rgba(33, 33, 33, 0.95) !important;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
}

.dialog-title {
  color: #00d4ff;
  font-weight: 600;
  padding: 24px 24px 0;
  display: flex;
  align-items: center;
}

.dialog-content {
  padding: 24px !important;
}

.form-field {
  margin-bottom: 16px;
}

.dialog-actions {
  padding: 16px 24px 24px;
  gap: 12px;
}

.cancel-btn {
  color: #ccc !important;
  border-color: rgba(255, 255, 255, 0.2) !important;
}

.save-btn {
  background: linear-gradient(45deg, #00d4ff, #0099ff) !important;
  color: white !important;
}
</style>
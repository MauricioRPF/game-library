<template>
  <div class="games-list-container">
    <!-- Hero Section -->
    <div class="hero-section">
      <div class="hero-content">
        <v-icon icon="mdi-gamepad-circle" size="x-large" class="hero-icon" />
        <h1 class="hero-title">Minha Coleção</h1>
        <p class="hero-subtitle">
          Explore e gerencie todos os jogos da sua biblioteca pessoal
        </p>
        
        <v-btn 
          color="primary" 
          size="x-large" 
          class="hero-btn mt-6"
          @click="navigateToDashboard"
        >
          <v-icon icon="mdi-plus-circle" class="mr-2" />
          Adicionar Novo Jogo
        </v-btn>
      </div>
      
      <div class="hero-graphics">
        <div class="floating-icon">
          <v-icon icon="mdi-controller" />
        </div>
        <div class="floating-icon">
          <v-icon icon="mdi-google-controller" />
        </div>
        <div class="floating-icon">
          <v-icon icon="mdi-sony-playstation" />
        </div>
        <div class="floating-icon">
          <v-icon icon="mdi-microsoft-xbox" />
        </div>
      </div>
    </div>

    <!-- Features Grid -->
    <div class="features-section">
      <h2 class="section-title">Por que usar o GameVault?</h2>
      
      <div class="features-grid">
        <v-card class="feature-card">
          <div class="feature-icon">
            <v-icon icon="mdi-cloud-upload" />
          </div>
          <h3 class="feature-title">Salve na Nuvem</h3>
          <p class="feature-description">
            Sua biblioteca sincronizada em todos os dispositivos, acessível de qualquer lugar
          </p>
        </v-card>

        <v-card class="feature-card">
          <div class="feature-icon">
            <v-icon icon="mdi-format-list-checks" />
          </div>
          <h3 class="feature-title">Organize por Status</h3>
          <p class="feature-description">
            Classifique seus jogos por progresso: Não iniciado, Jogando ou Finalizado
          </p>
        </v-card>

        <v-card class="feature-card">
          <div class="feature-icon">
            <v-icon icon="mdi-tag-multiple" />
          </div>
          <h3 class="feature-title">Categorize por Gênero</h3>
          <p class="feature-description">
            Organize sua coleção por gêneros e encontre rapidamente o que quer jogar
          </p>
        </v-card>

        <v-card class="feature-card">
          <div class="feature-icon">
            <v-icon icon="mdi-cellphone" />
          </div>
          <h3 class="feature-title">Multiplataforma</h3>
          <p class="feature-description">
            Registre jogos de PC, PlayStation, Xbox, Nintendo Switch e muito mais
          </p>
        </v-card>
      </div>
    </div>

    <!-- Quick Stats -->
    <div class="quick-stats-section">
      <v-card class="stats-card">
        <v-card-title class="stats-title">
          <v-icon icon="mdi-chart-box" class="mr-2" />
          Próximos Passos
        </v-card-title>
        
        <v-card-text class="stats-content">
          <div class="stat-item">
            <v-icon icon="mdi-gamepad-variant" color="#00d4ff" />
            <div class="stat-text">
              <div class="stat-main">Adicione seus primeiros jogos</div>
              <div class="stat-sub">Comece criando sua biblioteca pessoal</div>
            </div>
          </div>
          
          <div class="stat-item">
            <v-icon icon="mdi-progress-check" color="#4ade80" />
            <div class="stat-text">
              <div class="stat-main">Acompanhe seu progresso</div>
              <div class="stat-sub">Marque jogos como finalizados ou em andamento</div>
            </div>
          </div>
          
          <div class="stat-item">
            <v-icon icon="mdi-platform" color="#f59e0b" />
            <div class="stat-text">
              <div class="stat-main">Organize por plataforma</div>
              <div class="stat-sub">Categorize seus jogos por console ou PC</div>
            </div>
          </div>
        </v-card-text>
        
        <v-card-actions class="stats-actions">
          <v-btn 
            color="primary" 
            variant="flat" 
            @click="navigateToDashboard"
            class="action-btn"
          >
            <v-icon icon="mdi-rocket-launch" class="mr-2" />
            Começar Agora
          </v-btn>
        </v-card-actions>
      </v-card>
    </div>

    <!-- Platform Showcase -->
    <div class="platforms-section">
      <h2 class="section-title">Plataformas Suportadas</h2>
      
      <div class="platforms-grid">
        <div class="platform-item">
          <v-icon icon="mdi-desktop-tower" size="x-large" />
          <span>PC</span>
        </div>
        <div class="platform-item">
          <v-icon icon="mdi-sony-playstation" size="x-large" />
          <span>PlayStation</span>
        </div>
        <div class="platform-item">
          <v-icon icon="mdi-microsoft-xbox" size="x-large" />
          <span>Xbox</span>
        </div>
        <div class="platform-item">
          <v-icon icon="mdi-nintendo-switch" size="x-large" />
          <span>Nintendo</span>
        </div>
        <div class="platform-item">
          <v-icon icon="mdi-cellphone" size="x-large" />
          <span>Mobile</span>
        </div>
        <div class="platform-item">
          <v-icon icon="mdi-web" size="x-large" />
          <span>Cloud</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const navigateToDashboard = () => {
  router.push('/')
}
</script>

<style scoped>
.games-list-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

/* Hero Section */
.hero-section {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 60px;
  align-items: center;
  margin-bottom: 80px;
  padding: 40px 0;
}

.hero-content {
  flex: 1;
}

.hero-icon {
  color: #00d4ff;
  margin-bottom: 20px;
}

.hero-title {
  font-family: 'Orbitron', sans-serif;
  font-size: 3rem;
  font-weight: 700;
  background: linear-gradient(45deg, #00d4ff, #0099ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 16px;
  line-height: 1.1;
}

.hero-subtitle {
  font-size: 1.3rem;
  color: #ccc;
  line-height: 1.6;
  margin-bottom: 0;
}

.hero-btn {
  background: linear-gradient(45deg, #00d4ff, #0099ff) !important;
  color: white !important;
  border-radius: 16px;
  padding: 20px 32px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
}

.hero-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 16px 30px rgba(0, 212, 255, 0.4);
}

.hero-graphics {
  position: relative;
  width: 300px;
  height: 300px;
}

.floating-icon {
  position: absolute;
  background: rgba(0, 212, 255, 0.1);
  border: 2px solid rgba(0, 212, 255, 0.3);
  border-radius: 50%;
  padding: 20px;
  animation: float 6s ease-in-out infinite;
}

.floating-icon:nth-child(1) {
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  animation-delay: 0s;
}

.floating-icon:nth-child(2) {
  top: 50%;
  right: 0;
  transform: translateY(-50%);
  animation-delay: 1.5s;
}

.floating-icon:nth-child(3) {
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  animation-delay: 3s;
}

.floating-icon:nth-child(4) {
  top: 50%;
  left: 0;
  transform: translateY(-50%);
  animation-delay: 4.5s;
}

@keyframes float {
  0%, 100% { transform: translateY(0) translateX(var(--tx, 0)); }
  50% { transform: translateY(-20px) translateX(var(--tx, 0)); }
}

/* Features Section */
.features-section {
  margin-bottom: 80px;
}

.section-title {
  text-align: center;
  font-family: 'Orbitron', sans-serif;
  font-size: 2.2rem;
  font-weight: 600;
  color: #fff;
  margin-bottom: 40px;
  background: linear-gradient(45deg, #00d4ff, #0099ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

.feature-card {
  background: rgba(255, 255, 255, 0.05) !important;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 32px;
  text-align: center;
  transition: all 0.3s ease;
  height: 100%;
}

.feature-card:hover {
  transform: translateY(-8px);
  border-color: rgba(0, 212, 255, 0.5);
  box-shadow: 0 16px 40px rgba(0, 212, 255, 0.2);
}

.feature-icon {
  background: rgba(0, 212, 255, 0.1);
  border-radius: 50%;
  padding: 20px;
  display: inline-flex;
  margin-bottom: 20px;
  color: #00d4ff;
}

.feature-title {
  font-size: 1.3rem;
  font-weight: 600;
  color: #fff;
  margin-bottom: 12px;
}

.feature-description {
  color: #ccc;
  line-height: 1.6;
  font-size: 0.95rem;
}

/* Quick Stats Section */
.quick-stats-section {
  margin-bottom: 80px;
}

.stats-card {
  background: rgba(255, 255, 255, 0.05) !important;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  overflow: hidden;
}

.stats-title {
  color: #00d4ff;
  font-weight: 600;
  padding: 24px 24px 0;
  display: flex;
  align-items: center;
}

.stats-content {
  padding: 24px !important;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.stat-item:last-child {
  border-bottom: none;
}

.stat-text {
  flex: 1;
}

.stat-main {
  color: #fff;
  font-weight: 500;
  margin-bottom: 4px;
}

.stat-sub {
  color: #ccc;
  font-size: 0.9rem;
}

.stats-actions {
  padding: 0 24px 24px !important;
}

.action-btn {
  background: linear-gradient(45deg, #00d4ff, #0099ff) !important;
  color: white !important;
  border-radius: 12px;
  padding: 12px 24px;
  font-weight: 600;
}

/* Platforms Section */
.platforms-section {
  margin-bottom: 40px;
}

.platforms-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
}

.platform-item {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 24px 16px;
  text-align: center;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.platform-item:hover {
  background: rgba(0, 212, 255, 0.1);
  border-color: rgba(0, 212, 255, 0.3);
  transform: translateY(-4px);
}

.platform-item span {
  color: #fff;
  font-weight: 500;
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero-section {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 40px;
  }
  
  .hero-graphics {
    width: 200px;
    height: 200px;
    margin: 0 auto;
  }
  
  .hero-title {
    font-size: 2.2rem;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
  
  .platforms-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 480px) {
  .platforms-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .hero-title {
    font-size: 1.8rem;
  }
  
  .section-title {
    font-size: 1.8rem;
  }
}
</style>
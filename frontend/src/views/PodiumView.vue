<template>
  <div class="panel">
    <h2>🏆 Podium - Top 3</h2>
    
    <div v-if="loading" class="loading">Cargando...</div>
    
    <div v-else-if="podium.length === 0" class="empty-state">
      No hay atletas con posiciones asignadas
    </div>
    
    <div v-else class="podium-container">
      <div v-if="podium[1]" class="podium-place second">
        <div class="medal">🥈</div>
        <div class="position">2°</div>
        <div class="athlete-info">
          <h3>{{ podium[1].nombre }}</h3>
          <p class="dni">DNI: {{ podium[1].dni }}</p>
          <p class="time">⏱️ {{ podium[1].tiempo }}s</p>
          <p class="city">📍 {{ podium[1].ciudad }}</p>
        </div>
        <div class="platform">2</div>
      </div>

      <div v-if="podium[0]" class="podium-place first">
        <div class="crown">👑</div>
        <div class="medal">🥇</div>
        <div class="position">1°</div>
        <div class="athlete-info">
          <h3>{{ podium[0].nombre }}</h3>
          <p class="dni">DNI: {{ podium[0].dni }}</p>
          <p class="time">⏱️ {{ podium[0].tiempo }}s</p>
          <p class="city">📍 {{ podium[0].ciudad }}</p>
        </div>
        <div class="platform">1</div>
      </div>

      <div v-if="podium[2]" class="podium-place third">
        <div class="medal">🥉</div>
        <div class="position">3°</div>
        <div class="athlete-info">
          <h3>{{ podium[2].nombre }}</h3>
          <p class="dni">DNI: {{ podium[2].dni }}</p>
          <p class="time">⏱️ {{ podium[2].tiempo }}s</p>
          <p class="city">📍 {{ podium[2].ciudad }}</p>
        </div>
        <div class="platform">3</div>
      </div>
    </div>


    <div v-if="!loading && todosAtletas.length > 0" class="ranking-complete">
      <h3>🏃‍♂️ Ranking Completo</h3>
      <div class="ranking-list">
        <div 
          v-for="atleta in todosAtletas" 
          :key="atleta.id"
          class="ranking-item"
          :class="getRankingClass(atleta.posicion)"
        >
          <span class="rank-pos">{{ atleta.posicion }}°</span>
          <span class="rank-name">{{ atleta.nombre }}</span>
          <span class="rank-time">{{ atleta.tiempo }}s</span>
          <span class="rank-city">{{ atleta.ciudad }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { atletasAPI } from '../services/api'

const atletas = ref([])
const loading = ref(true)

const podium = computed(() => {
  return atletas.value
    .filter(a => a.posicion && a.posicion >= 1 && a.posicion <= 3)
    .sort((a, b) => a.posicion - b.posicion)
})

const todosAtletas = computed(() => {
  return atletas.value
    .filter(a => a.posicion && a.posicion > 0)
    .sort((a, b) => a.posicion - b.posicion)
})

const getRankingClass = (pos) => {
  if (pos === 1) return 'rank-gold'
  if (pos === 2) return 'rank-silver'
  if (pos === 3) return 'rank-bronze'
  return ''
}

const loadAtletas = async () => {
  try {
    loading.value = true
    atletas.value = await atletasAPI.getAll()
  } catch (error) {
    alert('Error al cargar atletas: ' + error.message)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadAtletas()
})
</script>

<style scoped>
.panel {
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}

h2 {
  color: #667eea;
  margin-bottom: 40px;
  text-align: center;
  font-size: 2.5em;
}

.loading, .empty-state {
  text-align: center;
  padding: 40px;
  color: #999;
  font-size: 18px;
}

.podium-container {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  gap: 20px;
  margin: 40px 0;
  min-height: 400px;
}

.podium-place {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  animation: slideUp 0.6s ease-out;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.crown {
  font-size: 40px;
  animation: bounce 1s infinite;
  position: absolute;
  top: -50px;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.medal {
  font-size: 60px;
  margin-bottom: 10px;
  animation: rotate 3s ease-in-out infinite;
}

@keyframes rotate {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(-10deg); }
  75% { transform: rotate(10deg); }
}

.position {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 15px;
  color: #333;
}

.athlete-info {
  text-align: center;
  padding: 20px;
  background: white;
  border-radius: 10px;
  margin-bottom: 10px;
  min-width: 200px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

.athlete-info h3 {
  font-size: 20px;
  margin-bottom: 10px;
  color: #333;
}

.dni, .time, .city {
  font-size: 14px;
  margin: 5px 0;
  color: #666;
}

.platform {
  width: 150px;
  height: var(--height);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  font-weight: bold;
  color: white;
  border-radius: 10px 10px 0 0;
}

.first {
  order: 2;
}

.first .platform {
  --height: 200px;
  background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
}

.second {
  order: 1;
}

.second .platform {
  --height: 150px;
  background: linear-gradient(135deg, #c0c0c0 0%, #e8e8e8 100%);
}

.third {
  order: 3;
}

.third .platform {
  --height: 100px;
  background: linear-gradient(135deg, #cd7f32 0%, #e6a57e 100%);
}

.ranking-complete {
  margin-top: 60px;
  padding-top: 40px;
  border-top: 3px solid #667eea;
}

.ranking-complete h3 {
  color: #667eea;
  text-align: center;
  margin-bottom: 30px;
  font-size: 1.8em;
}

.ranking-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ranking-item {
  display: grid;
  grid-template-columns: 60px 1fr 120px 150px;
  align-items: center;
  padding: 15px 20px;
  background: #f8f9fa;
  border-radius: 8px;
  transition: all 0.3s;
  gap: 15px;
}

.ranking-item:hover {
  transform: translateX(10px);
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

.rank-pos {
  font-size: 24px;
  font-weight: bold;
  color: #667eea;
}

.rank-name {
  font-weight: 600;
  color: #333;
}

.rank-time {
  color: #666;
  text-align: center;
}

.rank-city {
  color: #999;
  text-align: right;
}

.rank-gold {
  background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
  font-weight: bold;
}

.rank-silver {
  background: linear-gradient(135deg, #c0c0c0 0%, #e8e8e8 100%);
  font-weight: bold;
}

.rank-bronze {
  background: linear-gradient(135deg, #cd7f32 0%, #e6a57e 100%);
  font-weight: bold;
}

@media (max-width: 768px) {
  .podium-container {
    flex-direction: column;
    align-items: center;
  }
  
  .first, .second, .third {
    order: 0 !important;
  }

  .ranking-item {
    grid-template-columns: 50px 1fr;
    gap: 10px;
  }

  .rank-time, .rank-city {
    grid-column: 2;
    text-align: left;
  }
}
</style>
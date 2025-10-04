
<template>
  <div class="list-container">
    <h3>Lista de Atletas ({{ atletas.length }})</h3>
    <div v-if="atletas.length === 0" class="empty-state">
      No hay atletas registrados
    </div>
    <div v-else class="table-responsive">
      <table>
        <thead>
          <tr>
            <th>Pos</th>
            <th>DNI</th>
            <th>Nombre</th>
            <th>Tiempo (s)</th>
            <th>Ciudad</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr 
            v-for="atleta in atletasOrdenados" 
            :key="atleta.id"
            :class="getPodiumClass(atleta.posicion)"
          >
            <td>
              <span class="posicion-badge">
                {{ atleta.posicion || '-' }}
                <span v-if="atleta.posicion === 1">🥇</span>
                <span v-if="atleta.posicion === 2">🥈</span>
                <span v-if="atleta.posicion === 3">🥉</span>
              </span>
            </td>
            <td>{{ atleta.dni }}</td>
            <td><strong>{{ atleta.nombre }}</strong></td>
            <td>{{ atleta.tiempo || '-' }}</td>
            <td>{{ atleta.ciudad || '-' }}</td>
            <td>
              <button 
                class="btn btn-small btn-edit" 
                @click="$emit('edit', atleta)"
              >
                ✏️ Editar
              </button>
              <button 
                class="btn btn-small btn-delete" 
                @click="$emit('delete', atleta.id)"
              >
                🗑️ Eliminar
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  atletas: {
    type: Array,
    required: true
  }
})

defineEmits(['edit', 'delete'])

const atletasOrdenados = computed(() => {
  return [...props.atletas].sort((a, b) => {
    if (a.tiempo && b.tiempo) {
      return a.tiempo - b.tiempo
    }
    if (a.tiempo) return -1
    if (b.tiempo) return 1
    return 0
  })
})

const getPodiumClass = (posicion) => {
  if (posicion === 1) return 'gold'
  if (posicion === 2) return 'silver'
  if (posicion === 3) return 'bronze'
  return ''
}
</script>

<style scoped>
.list-container {
  margin-top: 30px;
}

h3 {
  color: #333;
  margin-bottom: 20px;
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: #999;
  font-style: italic;
}

.table-responsive {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  background: white;
}

thead {
  background: #667eea;
  color: white;
}

th, td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

tbody tr {
  transition: all 0.3s;
}

tbody tr:hover {
  background: #f8f9fa;
  transform: scale(1.01);
}

.posicion-badge {
  font-weight: bold;
  font-size: 16px;
}

tr.gold {
  background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
  font-weight: bold;
}

tr.silver {
  background: linear-gradient(135deg, #c0c0c0 0%, #e8e8e8 100%);
  font-weight: bold;
}

tr.bronze {
  background: linear-gradient(135deg, #cd7f32 0%, #e6a57e 100%);
  font-weight: bold;
}

tr.gold:hover, tr.silver:hover, tr.bronze:hover {
  transform: scale(1.02);
  box-shadow: 0 4px 15px rgba(0,0,0,0.2);
}

.btn {
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  margin-right: 5px;
  transition: all 0.3s;
}

.btn-small {
  padding: 5px 10px;
  font-size: 12px;
}

.btn-edit {
  background: #28a745;
  color: white;
}

.btn-edit:hover {
  background: #218838;
}

.btn-delete {
  background: #dc3545;
  color: white;
}

.btn-delete:hover {
  background: #c82333;
}

@media (max-width: 768px) {
  table {
    font-size: 12px;
  }
  
  th, td {
    padding: 8px 4px;
  }
}
</style>
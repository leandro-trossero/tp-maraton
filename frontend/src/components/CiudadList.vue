<template>
  <div class="list-container">
    <h3>Lista de Ciudades ({{ ciudades.length }})</h3>
    <div v-if="ciudades.length === 0" class="empty-state">
      No hay ciudades registradas
    </div>
    <div v-else class="table-responsive">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="ciudad in ciudades" :key="ciudad.id">
            <td>{{ ciudad.id }}</td>
            <td>{{ ciudad.nombre }}</td>
            <td>
              <button 
                class="btn btn-small btn-edit" 
                @click="$emit('edit', ciudad)"
              >
                ✏️ Editar
              </button>
              <button 
                class="btn btn-small btn-delete" 
                @click="$emit('delete', ciudad.id)"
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
defineProps({
  ciudades: {
    type: Array,
    required: true
  }
})

defineEmits(['edit', 'delete'])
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

tbody tr:hover {
  background: #f8f9fa;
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
</style>
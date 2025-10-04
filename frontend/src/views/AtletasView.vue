
<template>
  <div class="panel">
    <h2>Gestión de Atletas</h2>
    
    <div class="filter-section">
      <label>Filtrar por Ciudad:</label>
      <select v-model="filtroCiudad">
        <option value="">Todas las ciudades</option>
        <option v-for="ciudad in ciudades" :key="ciudad.id" :value="ciudad.id">
          {{ ciudad.nombre }}
        </option>
      </select>
    </div>

    <AtletaForm 
      :atleta-edit="atletaEdit"
      :ciudades="ciudades"
      @save="handleSave" 
      @cancel="cancelEdit" 
    />
    
    <AtletaList 
      :atletas="atletasFiltrados" 
      @edit="editAtleta" 
      @delete="deleteAtleta" 
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { atletasAPI, ciudadesAPI } from '../services/api'
import AtletaForm from '../components/AtletaForm.vue'
import AtletaList from '../components/AtletaList.vue'

const atletas = ref([])
const ciudades = ref([])
const atletaEdit = ref(null)
const filtroCiudad = ref('')

const atletasFiltrados = computed(() => {
  if (!filtroCiudad.value) return atletas.value
  const ciudadNombre = ciudades.value.find(c => c.id === parseInt(filtroCiudad.value))?.nombre
  return atletas.value.filter(a => a.ciudad === ciudadNombre)
})

const loadData = async () => {
  try {
    atletas.value = await atletasAPI.getAll()
    ciudades.value = await ciudadesAPI.getAll()
  } catch (error) {
    alert('Error al cargar datos: ' + error.message)
  }
}

const handleSave = async (atleta) => {
  try {
    let posicionCalculada = null
    
    if (atleta.tiempo) {
      const otrosAtletas = atletas.value.filter(a => a.id !== atleta.id && a.tiempo)
      posicionCalculada = 1 + otrosAtletas.filter(a => a.tiempo < atleta.tiempo).length
    }

    if (atleta.id) {
      await atletasAPI.update(atleta.id, {
        dni: atleta.dni,
        nombre: atleta.nombre,
        tiempo: atleta.tiempo,
        posicion: posicionCalculada,
        ciudadId: atleta.ciudadId
      })
      alert('✅ Atleta actualizado correctamente')
    } else {
      await atletasAPI.create({
        dni: atleta.dni,
        nombre: atleta.nombre,
        tiempo: atleta.tiempo,
        posicion: posicionCalculada,
        ciudadId: atleta.ciudadId
      })
      alert('✅ Atleta creado correctamente')
    }
    
    await recalcularPosiciones()
    await loadData()
    atletaEdit.value = null
  } catch (error) {
    if (error instanceof Response) {
      const data = await error.json()
      alert('❌ ' + (data.error || 'Error al guardar el atleta'))
    } else {
      alert('❌ Error al guardar: ' + error.message)
    }
  }
}

const recalcularPosiciones = async () => {
  try {
    const todosLosAtletas = await atletasAPI.getAll()
    const atletasConTiempo = todosLosAtletas.filter(a => a.tiempo)
    atletasConTiempo.sort((a, b) => a.tiempo - b.tiempo)
    
    for (let i = 0; i < atletasConTiempo.length; i++) {
      const atleta = atletasConTiempo[i]
      const nuevaPosicion = i + 1
      
      if (atleta.posicion !== nuevaPosicion) {
        const ciudadId = ciudades.value.find(c => c.nombre === atleta.ciudad)?.id
        await atletasAPI.update(atleta.id, {
          dni: atleta.dni,
          nombre: atleta.nombre,
          tiempo: atleta.tiempo,
          posicion: nuevaPosicion,
          ciudadId: ciudadId
        })
      }
    }
  } catch (error) {
    console.error('Error al recalcular posiciones:', error)
  }
}

const editAtleta = (atleta) => {
  const ciudadId = ciudades.value.find(c => c.nombre === atleta.ciudad)?.id
  atletaEdit.value = { 
    ...atleta,
    ciudadId: ciudadId
  }
}

const deleteAtleta = async (id) => {
  if (!confirm('¿Seguro que deseas eliminar este atleta?')) return
  try {
    await atletasAPI.delete(id)
    alert('✅ Atleta eliminado correctamente')
    await recalcularPosiciones()
    await loadData()
  } catch (error) {
    if (error instanceof Response) {
      const data = await error.json()
      alert('❌ ' + (data.error || 'Error al eliminar el atleta'))
    } else {
      alert('❌ Error al eliminar: ' + error.message)
    }
  }
}

const cancelEdit = () => {
  atletaEdit.value = null
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.panel {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}

h2 {
  color: #667eea;
  margin-bottom: 25px;
  text-align: center;
}

.filter-section {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 25px;
}

.filter-section label {
  display: block;
  margin-bottom: 10px;
  color: #333;
  font-weight: 600;
}

.filter-section select {
  width: 100%;
  padding: 10px;
  border: 2px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
}
</style>
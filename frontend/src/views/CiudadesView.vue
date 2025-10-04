
<template>
  <div class="panel">
    <h2>Gestión de Ciudades</h2>
    <CiudadForm 
      :ciudad-edit="ciudadEdit" 
      @save="handleSave" 
      @cancel="cancelEdit" 
    />
    <CiudadList 
      :ciudades="ciudades" 
      @edit="editCiudad" 
      @delete="deleteCiudad" 
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ciudadesAPI } from '../services/api'
import CiudadForm from '../components/CiudadForm.vue'
import CiudadList from '../components/CiudadList.vue'

const ciudades = ref([])
const ciudadEdit = ref(null)

const loadCiudades = async () => {
  try {
    ciudades.value = await ciudadesAPI.getAll()
  } catch (error) {
    alert('Error al cargar ciudades: ' + error.message)
  }
}

const handleSave = async (ciudad) => {
  try {
    if (ciudad.id) {
      await ciudadesAPI.update(ciudad.id, { nombre: ciudad.nombre })
      alert('✅ Ciudad actualizada correctamente')
    } else {
      await ciudadesAPI.create({ nombre: ciudad.nombre })
      alert('✅ Ciudad creada correctamente')
    }
    await loadCiudades()
    ciudadEdit.value = null
  } catch (error) {

    const errorMsg = error.message || 'Error al guardar la ciudad'
    

    if (error instanceof Response) {
      const data = await error.json()
      alert('❌ ' + (data.error || errorMsg))
    } else {
      alert('❌ ' + errorMsg)
    }
  }
}

const editCiudad = (ciudad) => {
  ciudadEdit.value = { ...ciudad }
}

const deleteCiudad = async (id) => {
  if (!confirm('¿Seguro que deseas eliminar esta ciudad?')) return
  try {
    await ciudadesAPI.delete(id)
    alert('✅ Ciudad eliminada correctamente')
    await loadCiudades()
  } catch (error) {
    if (error instanceof Response) {
      const data = await error.json()
      alert('❌ ' + (data.error || 'Error al eliminar la ciudad'))
    } else {
      alert('❌ Error al eliminar: ' + error.message)
    }
  }
}

const cancelEdit = () => {
  ciudadEdit.value = null
}

onMounted(() => {
  loadCiudades()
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
</style>
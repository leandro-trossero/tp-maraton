
<template>
  <div class="form-container">
    <h3>{{ atletaEdit ? 'Editar Atleta' : 'Nuevo Atleta' }}</h3>
    <form @submit.prevent="onSubmit">
      <div class="form-row">
        <div class="form-group">
          <label>DNI *</label>
          <input 
            v-model="form.dni" 
            type="text" 
            placeholder="Ej: 12345678"
            required
            @blur="validarDNI"
            @input="errorDNI = ''"
          >
          <small v-if="errorDNI" class="error-text">{{ errorDNI }}</small>
        </div>
        <div class="form-group">
          <label>Nombre Completo *</label>
          <input 
            v-model="form.nombre" 
            type="text" 
            placeholder="Ej: Juan Pérez"
            required
            @blur="validarNombre"
            @input="errorNombre = ''"
          >
          <small v-if="errorNombre" class="error-text">{{ errorNombre }}</small>
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>Tiempo (segundos) *</label>
          <input 
            v-model.number="form.tiempo" 
            type="number" 
            step="0.01"
            min="0.01"
            placeholder="Ej: 125.50"
            required
          >
          <small class="help-text">La posición se calculará automáticamente según el tiempo</small>
        </div>
        <div class="form-group">
          <label>Ciudad *</label>
          <select v-model="form.ciudadId" required>
            <option value="">Seleccione una ciudad</option>
            <option v-for="ciudad in ciudades" :key="ciudad.id" :value="ciudad.id">
              {{ ciudad.nombre }}
            </option>
          </select>
        </div>
      </div>

      <div class="btn-group">
        <button type="submit" class="btn btn-primary" :disabled="!!errorDNI || !!errorNombre"> {{ atletaEdit ? 'Actualizar' : 'Crear' }}
        </button>
        <button 
          v-if="atletaEdit" 
          type="button" 
          class="btn btn-secondary" 
          @click="cancelar"
        >
          Cancelar
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { atletasAPI } from '../services/api'

const props = defineProps({
  atletaEdit: Object,
  ciudades: Array
})

const emit = defineEmits(['save', 'cancel'])

const form = ref({
  dni: '',
  nombre: '',
  tiempo: null,
  ciudadId: ''
})

const errorDNI = ref('')
const errorNombre = ref('')
const errorTiempo = ref('')


const validarDNI = async () => {
  if (!form.value.dni.trim()) {
    errorDNI.value = ''
    return
  }
  try {
    const atletas = await atletasAPI.getAll()
    const dniExiste = atletas.find(a => 
      a.dni === form.value.dni.trim() && a.id !== props.atletaEdit?.id
    )
    errorDNI.value = dniExiste ? `⚠️ El DNI ${form.value.dni} ya está registrado por ${dniExiste.nombre}` : ''
  } catch (error) {
    console.error('Error al validar DNI:', error)
  }
}


const validarNombre = async () => {
  if (!form.value.nombre.trim()) {
    errorNombre.value = ''
    return
  }
  try {
    const atletas = await atletasAPI.getAll()
    const nombreNormalizado = form.value.nombre.trim().toLowerCase()
    const existe = atletas.find(a => 
      a.nombre.toLowerCase() === nombreNormalizado && a.id !== props.atletaEdit?.id
    )
    errorNombre.value = existe ? `⚠️ El nombre "${existe.nombre}" ya está registrado con DNI ${existe.dni}` : ''
  } catch (error) {
    console.error('Error al validar nombre:', error)
  }
}


const validarTiempo = async () => {
  if (!form.value.tiempo || form.value.tiempo <= 0) {
    errorTiempo.value = ''
    return
  }
  try {
    const atletas = await atletasAPI.getAll()
    const tiempoExiste = atletas.find(a => 
      a.tiempo === form.value.tiempo && a.id !== props.atletaEdit?.id
    )
    errorTiempo.value = tiempoExiste ? `⚠️ El tiempo ${form.value.tiempo} ya está registrado por ${tiempoExiste.nombre}` : ''
  } catch (error) {
    console.error('Error al validar tiempo:', error)
  }
}


const onSubmit = async () => {
  await validarDNI()
  await validarNombre()
  await validarTiempo()

  if (errorDNI.value || errorNombre.value || errorTiempo.value) return

  if (!form.value.nombre.trim()) { alert('El nombre no puede estar vacío'); return }
  if (!form.value.dni.trim()) { alert('El DNI no puede estar vacío'); return }
  if (!form.value.tiempo || form.value.tiempo <= 0) { alert('Debe ingresar un tiempo válido mayor a 0'); return }
  if (!form.value.ciudadId) { alert('Debe seleccionar una ciudad'); return }

  emit('save', {
    id: props.atletaEdit?.id,
    dni: form.value.dni.trim(),
    nombre: form.value.nombre.trim(),
    tiempo: form.value.tiempo,
    ciudadId: form.value.ciudadId
  })

  resetForm()
}


const resetForm = () => {
  form.value = { dni: '', nombre: '', tiempo: null, ciudadId: '' }
  errorDNI.value = ''
  errorNombre.value = ''
  errorTiempo.value = ''
}


const cancelar = () => {
  resetForm()
  emit('cancel')
}


watch(() => props.atletaEdit, (newVal) => {
  if (newVal) {
    form.value = {
      dni: newVal.dni,
      nombre: newVal.nombre,
      tiempo: newVal.tiempo,
      ciudadId: newVal.ciudadId
    }
    errorDNI.value = ''
    errorNombre.value = ''
    errorTiempo.value = ''
  } else {
    resetForm()
  }
})
</script>

<style scoped>
.form-container {
  background: #f8f9fa;
  padding: 25px;
  border-radius: 8px;
  margin-bottom: 30px;
}

h3 {
  color: #333;
  margin-bottom: 20px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 8px;
  color: #333;
  font-weight: 600;
}

input, select {
  width: 100%;
  padding: 10px;
  border: 2px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  transition: border 0.3s;
}

input:focus, select:focus {
  outline: none;
  border-color: #667eea;
}

.help-text {
  display: block;
  margin-top: 5px;
  font-size: 12px;
  color: #667eea;
  font-style: italic;
}

.error-text {
  display: block;
  margin-top: 5px;
  font-size: 12px;
  color: #dc3545;
  font-weight: 600;
}

.btn-group {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-primary {
  background: #667eea;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: #5568d3;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background: #5a6268;
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>

<template>
  <div class="form-container">
    <h3>{{ ciudadEdit ? 'Editar Ciudad' : 'Nueva Ciudad' }}</h3>
    <form @submit.prevent="onSubmit">
      <div class="form-group">
        <label>Nombre de la Ciudad *</label>
        <input 
          v-model="form.nombre" 
          type="text" 
          placeholder="Ingrese nombre de la ciudad"
          required
          @blur="validarNombre"
          @input="errorNombre = ''"
        >
        <small v-if="errorNombre" class="error-text">{{ errorNombre }}</small>
      </div>
      <div class="btn-group">
        <button type="submit" class="btn btn-primary" :disabled="!!errorNombre">
          {{ ciudadEdit ? 'Actualizar' : 'Crear' }}
        </button>
        <button 
          v-if="ciudadEdit" 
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
import { ciudadesAPI } from '../services/api'

const props = defineProps({
  ciudadEdit: Object
})

const emit = defineEmits(['save', 'cancel'])

const form = ref({
  nombre: ''
})

const errorNombre = ref('')

const validarNombre = async () => {
  if (!form.value.nombre.trim()) {
    errorNombre.value = ''
    return
  }

  try {
    const ciudades = await ciudadesAPI.getAll()
    const nombreNormalizado = form.value.nombre.trim().toLowerCase()
    const existe = ciudades.find(c => 
      c.nombre.toLowerCase() === nombreNormalizado && 
      c.id !== props.ciudadEdit?.id
    )

    if (existe) {
      errorNombre.value = `⚠️ La ciudad "${existe.nombre}" ya existe`
    } else {
      errorNombre.value = ''
    }
  } catch (error) {
    console.error('Error al validar ciudad:', error)
  }
}

const onSubmit = async () => {

  await validarNombre()
  
  if (errorNombre.value) {
    return
  }

  if (!form.value.nombre.trim()) {
    alert('El nombre no puede estar vacío')
    return
  }
  
  emit('save', {
    id: props.ciudadEdit?.id,
    nombre: form.value.nombre.trim()
  })
  
  resetForm()
}

const resetForm = () => {
  form.value.nombre = ''
  errorNombre.value = ''
}

const cancelar = () => {
  resetForm()
  emit('cancel')
}

watch(() => props.ciudadEdit, (newVal) => {
  if (newVal) {
    form.value.nombre = newVal.nombre
    errorNombre.value = ''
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

.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 8px;
  color: #333;
  font-weight: 600;
}

input {
  width: 100%;
  padding: 10px;
  border: 2px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  transition: border 0.3s;
}

input:focus {
  outline: none;
  border-color: #667eea;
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
</style>
<template>
  <div class="panel">
    <h2>Bienvenido al Sistema de Gestión</h2>
    <div class="home-content">
      <div class="card">
        <h3>🏙️ Ciudades</h3>
        <p>Gestiona las ciudades participantes en la competencia.</p>
        <RouterLink to="/ciudades" class="btn btn-primary">Ir a Ciudades</RouterLink>
      </div>
      <div class="card">
        <h3>👤 Atletas</h3>
        <p>Administra los atletas y asigna sus ciudades.</p>
        <RouterLink to="/atletas" class="btn btn-primary">Ir a Atletas</RouterLink>
      </div>
      <div class="card">
        <h3>🏆 Podium</h3>
        <p>Visualiza el top 3 de atletas por posición.</p>
        <RouterLink to="/podium" class="btn btn-primary">Ver Podium</RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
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
  margin-bottom: 30px;
  text-align: center;
  font-size: 2em;
}

.home-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 25px;
  margin-top: 30px;
}

.card {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 30px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

.card h3 {
  color: #333;
  margin-bottom: 15px;
  font-size: 1.5em;
}

.card p {
  color: #666;
  margin-bottom: 20px;
  line-height: 1.6;
}

.btn {
  display: inline-block;
  padding: 12px 24px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s;
}

.btn-primary {
  background: #667eea;
  color: white;
}

.btn-primary:hover {
  background: #5568d3;
  transform: scale(1.05);
}
</style>
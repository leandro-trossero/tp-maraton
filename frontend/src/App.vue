<template>
  <div id="app">
    <header class="header">
      <h1>🏃‍♂️ Gestión de Atletas y Ciudades</h1>
      <nav class="nav-menu">
        <RouterLink to="/" class="nav-link">🏠 Inicio</RouterLink>
        <RouterLink to="/ciudades" class="nav-link">🏙️ Ciudades</RouterLink>
        <RouterLink to="/atletas" class="nav-link">👤 Atletas</RouterLink>
        <RouterLink to="/podium" class="nav-link">🏆 Podium</RouterLink>
      </nav>
    </header>
    <main>
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

#app {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
}

.header {
  background: white;
  padding: 25px;
  border-radius: 12px;
  margin-bottom: 25px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.2);
}

h1 {
  color: #667eea;
  text-align: center;
  margin-bottom: 20px;
  font-size: 2.2em;
}

.nav-menu {
  display: flex;
  gap: 15px;
  justify-content: center;
  flex-wrap: wrap;
}

.nav-link {
  padding: 12px 24px;
  background: #f0f0f0;
  border: 2px solid transparent;
  color: #333;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.3s;
  font-size: 16px;
}

.nav-link:hover {
  background: #e0e0e0;
  transform: translateY(-2px);
}

.nav-link.router-link-active {
  background: #667eea;
  color: white;
  border-color: #667eea;
}

main {
  animation: fadeIn 0.5s;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
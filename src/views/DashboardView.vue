<template>
  <div class="dashboard">
    <h1 class="page-title">Dashboard</h1>

    <div class="stats-grid">
      <div class="stat-card">
        <h3>Planos de Teste</h3>
        <p class="stat-value">{{ stats.planos }}</p>
      </div>
      <div class="stat-card">
        <h3>Suites de Teste</h3>
        <p class="stat-value">{{ stats.suites }}</p>
      </div>
      <div class="stat-card">
        <h3>Casos de Teste</h3>
        <p class="stat-value">{{ stats.casos }}</p>
      </div>
      <div class="stat-card">
        <h3>Defeitos Abertos</h3>
        <p class="stat-value">{{ stats.defeitosAbertos }}</p>
      </div>
    </div>

    <div class="dashboard-grid">
      <div class="card">
        <div class="card-header">
          <h2>Planos Recentes</h2>
          <router-link to="/planos" class="btn btn-secondary">Ver todos</router-link>
        </div>
        <div v-if="planos.length === 0" class="empty-state">Nenhum plano cadastrado</div>
        <table v-else>
          <thead><tr><th>Título</th></tr></thead>
          <tbody>
            <tr v-for="plano in planos" :key="plano.id">
              <td>{{ plano.titulo }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="card">
        <div class="card-header">
          <h2>Defeitos Recentes</h2>
          <router-link to="/defeitos" class="btn btn-secondary">Ver todos</router-link>
        </div>
        <div v-if="defeitos.length === 0" class="empty-state">Nenhum defeito cadastrado</div>
        <table v-else>
          <thead><tr><th>Título</th><th>Situação</th><th>Criticidade</th></tr></thead>
          <tbody>
            <tr v-for="defeito in defeitos" :key="defeito.id">
              <td>{{ defeito.titulo }}</td>
              <td><span class="badge badge-situacao">{{ defeito.situacao }}</span></td>
              <td><span :class="['badge', 'badge-' + defeito.criticidade.toLowerCase()]">{{ defeito.criticidade }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { planoService, defeitoService } from '../services'

const stats = ref({ planos: 0, suites: 0, casos: 0, defeitosAbertos: 0 })
const planos = ref([])
const defeitos = ref([])

onMounted(async () => {
  try {
    const [planosData, defeitosData] = await Promise.all([
      planoService.listar(),
      defeitoService.listar()
    ])

    planos.value = planosData.slice(0, 5)
    defeitos.value = defeitosData.filter(d => d.situacao === 'ABERTO').slice(0, 5)
    stats.value = {
      planos: planosData.length,
      suites: 0,
      casos: 0,
      defeitosAbertos: defeitosData.filter(d => d.situacao === 'ABERTO').length
    }
  } catch (error) {
    console.error('Erro ao carregar dados:', error)
  }
})
</script>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  text-align: center;
}

.stat-card h3 {
  color: #7f8c8d;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.stat-value {
  font-size: 2rem;
  font-weight: bold;
  color: #2c3e50;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 1rem;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #ecf0f1;
}

.badge-situacao {
  background: #3498db;
}
</style>
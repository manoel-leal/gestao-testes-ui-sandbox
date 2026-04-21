<template>
  <div>
    <div class="page-header">
      <div>
        <router-link to="/planos" class="btn btn-secondary">Voltar</router-link>
      </div>
    </div>

    <div v-if="loading" class="loading">Carregando...</div>
    <div v-else-if="plano">
      <div class="card">
        <h2>{{ plano.titulo }}</h2>
        <p class="item-descricao">{{ plano.descricao }}</p>
        <small class="item-meta">
          Criado por: {{ plano.criadoPor }} em {{ formatDate(plano.createdAt) }}
        </small>
      </div>

      <h3 class="page-title">Suites de Teste</h3>
      <div v-if="plano.suites && plano.suites.length === 0" class="empty-state">
        Nenhuma suite cadastrada neste plano.
      </div>
      <div v-else class="suites-grid">
        <div v-for="suite in plano.suites" :key="suite.id" class="card">
          <div class="item-header">
            <h4>{{ suite.titulo }}</h4>
            <div class="item-actions">
              <router-link :to="`/suites/${suite.id}`" class="btn btn-info">Visualizar</router-link>
              <router-link v-if="canManage" :to="`/suites/${suite.id}/editar`" class="btn btn-secondary">Editar</router-link>
            </div>
          </div>
          <p class="item-descricao">{{ suite.descricao }}</p>

          <h5 class="casos-title">Casos de Teste</h5>
          <div v-if="suite.casos && suite.casos.length === 0" class="empty-state">
            Nenhum caso cadastrado nesta suite.
          </div>
          <table v-else>
            <thead>
              <tr>
                <th>Título</th>
                <th>Pré-condição</th>
                <th>Resultado Esperado</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="caso in suite.casos" :key="caso.id">
                <td>{{ caso.titulo }}</td>
                <td>{{ caso.preCondicao }}</td>
                <td>{{ caso.resultadoEsperado }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { planoService } from '../services'
import { useAuthStore } from '../stores/auth'

const route = useRoute()
const authStore = useAuthStore()
const plano = ref(null)
const loading = ref(true)

const canManage = computed(() => authStore.canManagePlanos)

onMounted(async () => {
  try {
    plano.value = await planoService.buscarPorId(route.params.id)
  } catch (error) {
    console.error('Erro ao carregar plano:', error)
  } finally {
    loading.value = false
  }
})

const formatDate = (date) => new Date(date).toLocaleDateString('pt-BR')
</script>

<style scoped>
.suites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 1rem;
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
}

.item-actions {
  display: flex;
  gap: 0.5rem;
}

.item-descricao {
  color: #7f8c8d;
  margin-bottom: 1rem;
}

.item-meta {
  color: #95a5a6;
}

.casos-title {
  margin: 1rem 0 0.5rem;
  color: #2c3e50;
}

.btn-info {
  background: #3498db;
  color: white;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  text-decoration: none;
  font-size: 0.9rem;
}
</style>
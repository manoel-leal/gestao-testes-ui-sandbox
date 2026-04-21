<template>
  <div>
    <div class="page-header">
      <div>
        <router-link to="/suites" class="btn btn-secondary">Voltar</router-link>
      </div>
    </div>

    <div v-if="loading" class="loading">Carregando...</div>
    <div v-else-if="suite">
      <div class="card">
        <h2>{{ suite.titulo }}</h2>
        <p class="item-descricao">{{ suite.descricao }}</p>
        <span class="badge badge-media">{{ suite.funcionalidade }}</span>
      </div>

      <h3 class="page-title">Casos de Teste</h3>
      <div v-if="suite.casos && suite.casos.length === 0" class="empty-state">
        Nenhum caso cadastrado nesta suite.
      </div>
      <div v-else class="casos-grid">
        <div v-for="caso in suite.casos" :key="caso.id" class="card">
          <div class="item-header">
            <h4>{{ caso.titulo }}</h4>
            <div class="item-actions">
              <router-link v-if="canManage" :to="`/casos/${caso.id}/editar`" class="btn btn-secondary">Editar</router-link>
            </div>
          </div>
          <div class="caso-detalhes">
            <p><strong>Pré-condição:</strong> {{ caso.preCondicao }}</p>
            <p><strong>Passos:</strong> {{ caso.passos }}</p>
            <p><strong>Resultado Esperado:</strong> {{ caso.resultadoEsperado }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { suiteService } from '../services'
import { useAuthStore } from '../stores/auth'

const route = useRoute()
const authStore = useAuthStore()
const suite = ref(null)
const loading = ref(true)

const canManage = computed(() => authStore.canManagePlanos)

onMounted(async () => {
  try {
    suite.value = await suiteService.buscarPorId(route.params.id)
  } catch (error) {
    console.error('Erro ao carregar suite:', error)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.casos-grid {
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

.caso-detalhes p {
  margin-bottom: 0.5rem;
  color: #555;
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
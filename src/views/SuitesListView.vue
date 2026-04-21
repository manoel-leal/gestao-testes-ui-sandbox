<template>
  <div>
    <div class="page-header">
      <h1 class="page-title">Suites de Teste</h1>
      <router-link v-if="canManage" to="/suites/novo" class="btn btn-primary">Nova Suite</router-link>
    </div>

    <div v-if="loading" class="loading">Carregando...</div>
    <div v-else-if="suites.length === 0" class="empty-state">
      Nenhuma suite cadastrada.
      <router-link v-if="canManage" to="/suites/novo">Clique aqui para criar.</router-link>
    </div>

    <div v-else class="suites-grid">
      <div v-for="suite in suites" :key="suite.id" class="card">
        <div class="item-header">
          <h3>{{ suite.titulo }}</h3>
          <div class="item-actions">
            <button @click="visualizar(suite.id)" class="btn btn-info">Visualizar</button>
            <router-link v-if="canManage" :to="`/suites/${suite.id}/editar`" class="btn btn-secondary">Editar</router-link>
            <button v-if="canManage" @click="confirmDelete(suite)" class="btn btn-danger">Excluir</button>
          </div>
        </div>
        <p class="item-descricao">{{ suite.descricao }}</p>
        <span class="badge badge-media">{{ suite.funcionalidade }}</span>
      </div>
    </div>

    <div v-if="showDeleteModal" class="modal-overlay" @click.self="showDeleteModal = false">
      <div class="modal">
        <h3>Confirmar Exclusão</h3>
        <p>Tem certeza que deseja excluir a suite "{{ suiteToDelete?.titulo }}"?</p>
        <div class="form-actions">
          <button @click="showDeleteModal = false" class="btn btn-secondary">Cancelar</button>
          <button @click="deleteSuite" class="btn btn-danger">Excluir</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { suiteService } from '../services'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const suites = ref([])
const loading = ref(true)
const showDeleteModal = ref(false)
const suiteToDelete = ref(null)

const canManage = computed(() => authStore.canManagePlanos)

onMounted(async () => {
  try {
    suites.value = await suiteService.listar()
  } catch (error) {
    console.error('Erro ao carregar suites:', error)
  } finally {
    loading.value = false
  }
})

const confirmDelete = (suite) => {
  suiteToDelete.value = suite
  showDeleteModal.value = true
}

const visualizar = (id) => {
  router.push({ path: `/suites/${id}` })
}

const deleteSuite = async () => {
  try {
    await suiteService.deletar(suiteToDelete.value.id)
    suites.value = suites.value.filter(s => s.id !== suiteToDelete.value.id)
    showDeleteModal.value = false
  } catch (error) {
    console.error('Erro ao excluir suite:', error)
  }
}
</script>

<style scoped>
.suites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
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
</style>
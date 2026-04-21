<template>
  <div>
    <div class="page-header">
      <h1 class="page-title">Casos de Teste</h1>
      <div class="header-actions">
        <router-link v-if="canExecute" to="/casos/execucao" class="btn btn-success">Executar Casos</router-link>
        <router-link v-if="canManage" to="/casos/novo" class="btn btn-primary">Novo Caso</router-link>
      </div>
    </div>

    <div v-if="loading" class="loading">Carregando...</div>
    <div v-else-if="casos.length === 0" class="empty-state">
      Nenhum caso cadastrado.
      <router-link v-if="canManage" to="/casos/novo">Clique aqui para criar.</router-link>
    </div>

    <div v-else class="casos-grid">
      <div v-for="caso in casos" :key="caso.id" class="card">
        <div class="item-header">
          <h3>{{ caso.titulo }}</h3>
          <div class="item-actions" v-if="canManage">
            <router-link :to="`/casos/${caso.id}/editar`" class="btn btn-secondary">Editar</router-link>
            <button @click="confirmDelete(caso)" class="btn btn-danger">Excluir</button>
          </div>
        </div>
        <p class="item-descricao">{{ caso.descricao }}</p>
        <div class="item-meta">
          <span :class="['badge', 'badge-' + caso.prioridade.toLowerCase()]">{{ caso.prioridade }}</span>
          <span v-if="caso.resultado" :class="['badge', 'badge-' + caso.resultado.toLowerCase()]">{{ caso.resultado }}</span>
        </div>

        <div v-if="caso.registros && caso.registros.length > 0" class="registros-section">
          <h5>Registros de Execução</h5>
          <table class="registros-table">
            <thead>
              <tr>
                <th>Data</th>
                <th>Criado Por</th>
                <th>Resultado</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="registro in caso.registros" :key="registro.id">
                <td>{{ formatDate(registro.createdAt) }}</td>
                <td>{{ registro.criadoPor }}</td>
                <td><span :class="['badge', 'badge-' + registro.resultado.toLowerCase()]">{{ registro.resultado }}</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div v-if="showDeleteModal" class="modal-overlay" @click.self="showDeleteModal = false">
      <div class="modal">
        <h3>Confirmar Exclusão</h3>
        <p>Tem certeza que deseja excluir o caso "{{ casoToDelete?.titulo }}"?</p>
        <div class="form-actions">
          <button @click="showDeleteModal = false" class="btn btn-secondary">Cancelar</button>
          <button @click="deleteCaso" class="btn btn-danger">Excluir</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { casoService } from '../services'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()
const casos = ref([])
const loading = ref(true)
const showDeleteModal = ref(false)
const casoToDelete = ref(null)

const canManage = computed(() => authStore.canManagePlanos)
const canExecute = computed(() => authStore.isAuthenticated)

onMounted(async () => {
  try {
    casos.value = await casoService.listar()
  } catch (error) {
    console.error('Erro ao carregar casos:', error)
  } finally {
    loading.value = false
  }
})

const confirmDelete = (caso) => {
  casoToDelete.value = caso
  showDeleteModal.value = true
}

const deleteCaso = async () => {
  try {
    await casoService.deletar(casoToDelete.value.id)
    casos.value = casos.value.filter(c => c.id !== casoToDelete.value.id)
    showDeleteModal.value = false
  } catch (error) {
    console.error('Erro ao excluir caso:', error)
  }
}

const formatDate = (date) => new Date(date).toLocaleDateString('pt-BR')
</script>

<style scoped>
.header-actions {
  display: flex;
  gap: 1rem;
}

.casos-grid {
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

.item-meta {
  display: flex;
  gap: 0.5rem;
}

.registros-section {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #eee;
}

.registros-section h5 {
  margin-bottom: 0.5rem;
  color: #2c3e50;
}

.registros-table {
  width: 100%;
  font-size: 0.85rem;
}

.registros-table th,
.registros-table td {
  padding: 0.5rem;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.registros-table th {
  background: #f8f9fa;
}
</style>
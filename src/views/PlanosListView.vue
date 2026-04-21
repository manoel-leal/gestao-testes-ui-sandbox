<template>
  <div>
    <div class="page-header">
      <h1 class="page-title">Planos de Teste</h1>
      <router-link v-if="canManage" to="/planos/novo" class="btn btn-primary">Novo Plano</router-link>
    </div>

    <div v-if="loading" class="loading">Carregando...</div>
    <div v-else-if="planos.length === 0" class="empty-state">
      Nenhum plano cadastrado.
      <router-link v-if="canManage" to="/planos/novo">Clique aqui para criar.</router-link>
    </div>

    <div v-else class="planos-grid">
      <div v-for="plano in planos" :key="plano.id" class="card">
        <div class="item-header">
          <h3>{{ plano.titulo }}</h3>
          <div class="item-actions">
            <button @click="visualizar(plano.id)" class="btn btn-info">Visualizar</button>
            <router-link v-if="canManage" :to="`/planos/${plano.id}/editar`" class="btn btn-secondary">Editar</router-link>
            <button v-if="canManage" @click="confirmDelete(plano)" class="btn btn-danger">Excluir</button>
          </div>
        </div>
        <p class="item-descricao">{{ plano.descricao }}</p>
        <small class="item-meta">Criado em: {{ formatDate(plano.createdAt) }}</small>
      </div>
    </div>

    <div v-if="showDeleteModal" class="modal-overlay" @click.self="showDeleteModal = false">
      <div class="modal">
        <h3>Confirmar Exclusão</h3>
        <p>Tem certeza que deseja excluir o plano "{{ planoToDelete?.titulo }}"?</p>
        <div class="form-actions">
          <button @click="showDeleteModal = false" class="btn btn-secondary">Cancelar</button>
          <button @click="deletePlano" class="btn btn-danger">Excluir</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { planoService } from '../services'
import { useAuthStore } from '../stores/auth'

const router = useRouter()

const authStore = useAuthStore()
const planos = ref([])
const loading = ref(true)
const showDeleteModal = ref(false)
const planoToDelete = ref(null)

const canManage = computed(() => authStore.canManagePlanos)

onMounted(async () => {
  try {
    planos.value = await planoService.listar()
  } catch (error) {
    console.error('Erro ao carregar planos:', error)
  } finally {
    loading.value = false
  }
})

const formatDate = (date) => new Date(date).toLocaleDateString('pt-BR')

const visualizar = (id) => {
  router.push({ path: `/planos/${id}` })
}

const confirmDelete = (plano) => {
  planoToDelete.value = plano
  showDeleteModal.value = true
}

const deletePlano = async () => {
  try {
    await planoService.deletar(planoToDelete.value.id)
    planos.value = planos.value.filter(p => p.id !== planoToDelete.value.id)
    showDeleteModal.value = false
  } catch (error) {
    console.error('Erro ao excluir plano:', error)
  }
}
</script>

<style scoped>
.planos-grid {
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
  color: #95a5a6;
}
</style>
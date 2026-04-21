<template>
  <div>
    <div class="page-header">
      <h1 class="page-title">Defeitos</h1>
      <router-link to="/defeitos/novo" class="btn btn-primary">Novo Defeito</router-link>
    </div>

    <div v-if="loading" class="loading">Carregando...</div>
    <div v-else-if="defeitos.length === 0" class="empty-state">
      Nenhum defeito cadastrado.
      <router-link to="/defeitos/novo">Clique aqui para criar.</router-link>
    </div>

    <div v-else class="defeitos-grid">
      <div v-for="defeito in defeitos" :key="defeito.id" class="card">
        <div class="item-header">
          <h3>{{ defeito.titulo }}</h3>
          <div class="item-actions">
            <router-link :to="`/defeitos/${defeito.id}/editar`" class="btn btn-secondary">Editar</router-link>
            <button @click="confirmDelete(defeito)" class="btn btn-danger">Excluir</button>
          </div>
        </div>
        <p class="item-descricao">{{ defeito.descricao }}</p>
        <div class="item-meta">
          <span class="badge badge-situacao">{{ defeito.situacao }}</span>
          <span :class="['badge', 'badge-' + defeito.criticidade.toLowerCase()]">{{ defeito.criticidade }}</span>
        </div>
      </div>
    </div>

    <div v-if="showDeleteModal" class="modal-overlay" @click.self="showDeleteModal = false">
      <div class="modal">
        <h3>Confirmar Exclusão</h3>
        <p>Tem certeza que deseja excluir o defeito "{{ defeitoToDelete?.titulo }}"?</p>
        <div class="form-actions">
          <button @click="showDeleteModal = false" class="btn btn-secondary">Cancelar</button>
          <button @click="deleteDefeito" class="btn btn-danger">Excluir</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { defeitoService } from '../services'

const defeitos = ref([])
const loading = ref(true)
const showDeleteModal = ref(false)
const defeitoToDelete = ref(null)

onMounted(async () => {
  try {
    defeitos.value = await defeitoService.listar()
  } catch (error) {
    console.error('Erro ao carregar defeitos:', error)
  } finally {
    loading.value = false
  }
})

const confirmDelete = (defeito) => {
  defeitoToDelete.value = defeito
  showDeleteModal.value = true
}

const deleteDefeito = async () => {
  try {
    await defeitoService.deletar(defeitoToDelete.value.id)
    defeitos.value = defeitos.value.filter(d => d.id !== defeitoToDelete.value.id)
    showDeleteModal.value = false
  } catch (error) {
    console.error('Erro ao excluir defeito:', error)
  }
}
</script>

<style scoped>
.defeitos-grid {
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

.badge-situacao {
  background: #3498db;
}
</style>
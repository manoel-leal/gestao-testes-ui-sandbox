<template>
  <div>
    <h1 class="page-title">Execução de Casos de Teste</h1>

    <div v-if="error" class="alert alert-error">{{ error }}</div>
    <div v-if="success" class="alert alert-success">{{ success }}</div>

    <div v-if="loading" class="loading">Carregando casos...</div>
    <div v-else-if="casos.length === 0" class="empty-state">Nenhum caso disponível para execução.</div>

    <div v-else class="execucao-container">
      <div class="card">
        <h3>Selecione o Caso de Teste</h3>
        <div class="casos-selector">
          <div v-for="caso in casos" :key="caso.id" :class="['caso-item', { selected: selectedCaso?.id === caso.id }]" @click="selectCaso(caso)">
            <div class="caso-item-header">
              <strong>{{ caso.titulo }}</strong>
              <span :class="['badge', 'badge-' + caso.prioridade.toLowerCase()]">{{ caso.prioridade }}</span>
            </div>
            <p>{{ caso.descricao }}</p>
          </div>
        </div>
      </div>

      <div v-if="selectedCaso" class="card">
        <h3>Executar: {{ selectedCaso.titulo }}</h3>

        <form @submit.prevent="handleExecute">
          <div class="form-group">
            <label for="resultado">Resultado *</label>
            <select id="resultado" v-model="execucao.resultado" required>
              <option value="SUCESSO">Sucesso</option>
              <option value="FALHA">Falha</option>
              <option value="BLOQUEADO">Bloqueado</option>
              <option value="CANCELADO">Cancelado</option>
            </select>
          </div>

          <div class="form-group">
            <label for="observacao">Observação</label>
            <textarea id="observacao" v-model="execucao.observacao"></textarea>
          </div>

          <div class="form-actions">
            <button type="button" @click="selectedCaso = null" class="btn btn-secondary">Cancelar</button>
            <button type="submit" class="btn btn-success" :disabled="executando">
              {{ executando ? 'Executando...' : 'Registrar Execução' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { casoService } from '../services'

const casos = ref([])
const selectedCaso = ref(null)
const loading = ref(true)
const executando = ref(false)
const error = ref('')
const success = ref('')

const execucao = ref({ resultado: 'SUCESSO', observacao: '' })

onMounted(async () => {
  try {
    casos.value = await casoService.listar()
  } catch (err) {
    console.error('Erro ao carregar casos:', err)
  } finally {
    loading.value = false
  }
})

const selectCaso = (caso) => {
  selectedCaso.value = caso
  execucao.value = { resultado: 'SUCESSO', observacao: '' }
  error.value = ''
  success.value = ''
}

const handleExecute = async () => {
  executando.value = true
  error.value = ''
  success.value = ''

  try {
    await casoService.executar({
      idCaso: selectedCaso.value.id,
      resultado: execucao.value.resultado,
      observacao: execucao.value.observacao
    })

    success.value = 'Execução registrada com sucesso!'
    selectedCaso.value = null

    const updatedCasos = await casoService.listar()
    casos.value = updatedCasos
  } catch (err) {
    error.value = err.response?.data?.error || 'Erro ao executar caso'
  } finally {
    executando.value = false
  }
}
</script>

<style scoped>
.execucao-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.casos-selector {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1rem;
}

.caso-item {
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
}

.caso-item:hover {
  border-color: #3498db;
  background: #f8f9fa;
}

.caso-item.selected {
  border-color: #3498db;
  background: #ebf5fb;
}

.caso-item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.caso-item p {
  color: #7f8c8d;
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .execucao-container {
    grid-template-columns: 1fr;
  }
}
</style>
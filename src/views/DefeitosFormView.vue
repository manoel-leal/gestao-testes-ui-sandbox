<template>
  <div>
    <h1 class="page-title">{{ isEditing ? 'Editar Defeito' : 'Novo Defeito' }}</h1>

    <div v-if="error" class="alert alert-error">{{ error }}</div>

    <form @submit.prevent="handleSubmit" class="card">
      <div class="form-group">
        <label for="casoId">Caso de Teste *</label>
        <div class="autocomplete-container">
          <input 
            type="text" 
            v-model="casoSearch" 
            @input="searchCasos"
            @focus="showCasosDropdown = true"
            placeholder="Digite para buscar caso..."
            class="autocomplete-input"
            required
          />
          <div v-if="showCasosDropdown && filteredCasos.length > 0" class="autocomplete-dropdown">
            <div 
              v-for="caso in filteredCasos" 
              :key="caso.id" 
              class="autocomplete-item"
              @click="selectCaso(caso)"
            >
              {{ caso.titulo }}
            </div>
          </div>
        </div>
        <div v-if="selectedCaso" class="selected-caso">
          <span>Caso selecionado: <strong>{{ selectedCaso.titulo }}</strong></span>
          <button type="button" @click="clearCaso" class="btn-remove">×</button>
        </div>
      </div>

      <div class="form-group">
        <label for="titulo">Título *</label>
        <input id="titulo" v-model="form.titulo" type="text" required />
      </div>

      <div class="form-group">
        <label for="descricao">Descrição *</label>
        <textarea id="descricao" v-model="form.descricao" required></textarea>
      </div>

      <div class="form-group">
        <label for="criticidade">Criticidade *</label>
        <select id="criticidade" v-model="form.criticidade" required>
          <option value="BAIXA">Baixa</option>
          <option value="MEDIA">Média</option>
          <option value="ALTA">Alta</option>
        </select>
      </div>

      <div v-if="isEditing" class="form-group">
        <label for="situacao">Situação</label>
        <select id="situacao" v-model="form.situacao">
          <option value="ABERTO">Aberto</option>
          <option value="EM_CORRECAO">Em Correção</option>
          <option value="CORRIGIDO">Corrigido</option>
          <option value="EM_TESTES">Em Testes</option>
          <option value="CONCLUIDO">Concluído</option>
          <option value="CANCELADO">Cancelado</option>
        </select>
      </div>

      <div v-if="isEditing && defeito?.comentarios?.length" class="comentarios-section">
        <h3>Comentários</h3>
        <div v-for="(comentario, index) in defeito.comentarios" :key="index" class="comentario">
          <p>{{ comentario.comentario }}</p>
          <small>{{ formatDate(comentario.createdAt) }}</small>
        </div>
      </div>

      <div v-if="isEditing" class="form-group">
        <label for="novoComentario">Adicionar Comentário</label>
        <textarea id="novoComentario" v-model="novoComentario"></textarea>
      </div>

      <div class="form-actions">
        <button type="button" @click="router.back()" class="btn btn-secondary">Voltar</button>
        <button type="submit" class="btn btn-primary" :disabled="loading">
          {{ loading ? 'Salvando...' : 'Salvar' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { defeitoService, casoService } from '../services'

const route = useRoute()
const router = useRouter()

const form = ref({ titulo: '', descricao: '', criticidade: 'MEDIA', situacao: 'ABERTO', casoId: '' })
const defeito = ref(null)
const loading = ref(false)
const error = ref('')
const novoComentario = ref('')

const casoSearch = ref('')
const allCasos = ref([])
const filteredCasos = ref([])
const showCasosDropdown = ref(false)
const selectedCaso = ref(null)

const isEditing = computed(() => !!route.params.id)

const searchCasos = async () => {
  if (casoSearch.value.length < 2) {
    filteredCasos.value = []
    return
  }
  
  if (allCasos.value.length === 0) {
    allCasos.value = await casoService.listar()
  }
  
  const search = casoSearch.value.toLowerCase()
  filteredCasos.value = allCasos.value.filter(c => 
    c.titulo.toLowerCase().includes(search)
  ).slice(0, 10)
}

const selectCaso = (caso) => {
  selectedCaso.value = caso
  form.value.casoId = caso.id
  casoSearch.value = caso.titulo
  showCasosDropdown.value = false
}

const clearCaso = () => {
  selectedCaso.value = null
  form.value.casoId = ''
  casoSearch.value = ''
}

onMounted(async () => {
  if (isEditing.value) {
    try {
      defeito.value = await defeitoService.buscarPorId(route.params.id)
      form.value = { 
        titulo: defeito.value.titulo, 
        descricao: defeito.value.descricao, 
        criticidade: defeito.value.criticidade, 
        situacao: defeito.value.situacao,
        casoId: defeito.value.casoId
      }
      if (defeito.value.caso) {
        selectedCaso.value = defeito.value.caso
        casoSearch.value = defeito.value.caso.titulo
      }
    } catch {
      router.push({ name: 'defeitos' })
    }
  }
})

const formatDate = (date) => new Date(date).toLocaleString('pt-BR')

const handleSubmit = async () => {
  loading.value = true
  error.value = ''
  try {
    if (isEditing.value) {
      await defeitoService.atualizar(route.params.id, form.value)
      if (novoComentario.value.trim()) {
        await defeitoService.adicionarComentario(route.params.id, novoComentario.value)
      }
    } else {
      await defeitoService.criar(form.value)
    }
    router.push({ name: 'defeitos' })
  } catch (err) {
    error.value = err.response?.data?.error || 'Erro ao salvar defeito'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.comentarios-section {
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid #ecf0f1;
}

.comentario {
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 4px;
  margin-bottom: 0.5rem;
}

.autocomplete-container {
  position: relative;
}

.autocomplete-input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.autocomplete-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border: 1px solid #ddd;
  border-top: none;
  max-height: 200px;
  overflow-y: auto;
  z-index: 1000;
  border-radius: 0 0 4px 4px;
}

.autocomplete-item {
  padding: 0.75rem;
  cursor: pointer;
  border-bottom: 1px solid #eee;
}

.autocomplete-item:hover {
  background: #f0f0f0;
}

.selected-caso {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 0.5rem;
  padding: 0.5rem;
  background: #d5f4e6;
  border-radius: 4px;
}

.btn-remove {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #e74c3c;
}
</style>
<template>
  <div>
    <h1 class="page-title">{{ isEditing ? 'Editar Caso de Teste' : 'Novo Caso de Teste' }}</h1>

    <div v-if="error" class="alert alert-error">{{ error }}</div>

    <form @submit.prevent="handleSubmit" class="card">
      <div class="form-group">
        <label for="titulo">Título *</label>
        <input id="titulo" v-model="form.titulo" type="text" required />
      </div>

      <div class="form-group">
        <label for="descricao">Descrição *</label>
        <textarea id="descricao" v-model="form.descricao" required></textarea>
      </div>

      <div class="form-group">
        <label for="prioridade">Prioridade *</label>
        <select id="prioridade" v-model="form.prioridade" required>
          <option value="BAIXA">Baixa</option>
          <option value="MEDIA">Média</option>
          <option value="ALTA">Alta</option>
        </select>
      </div>

      <div class="form-group">
        <label for="criticidade">Criticidade *</label>
        <select id="criticidade" v-model="form.criticidade" required>
          <option value="BAIXA">Baixa</option>
          <option value="MEDIA">Média</option>
          <option value="ALTA">Alta</option>
        </select>
      </div>

      <div class="form-group">
        <label for="preCondicao">Pré-condição</label>
        <textarea id="preCondicao" v-model="form.preCondicao"></textarea>
      </div>

      <div class="form-group">
        <label for="suiteId">Suite de Teste *</label>
        <select id="suiteId" v-model="form.suiteId" required>
          <option value="">Selecione uma suite</option>
          <option v-for="suite in suites" :key="suite.id" :value="suite.id">{{ suite.titulo }}</option>
        </select>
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
import { casoService, suiteService } from '../services'

const route = useRoute()
const router = useRouter()

const form = ref({ titulo: '', descricao: '', prioridade: 'MEDIA', criticidade: 'MEDIA', preCondicao: '', suiteId: '' })
const suites = ref([])
const loading = ref(false)
const error = ref('')

const isEditing = computed(() => !!route.params.id)

onMounted(async () => {
  try {
    suites.value = await suiteService.listar()
    if (isEditing.value) {
      const caso = await casoService.buscarPorId(route.params.id)
      form.value = { titulo: caso.titulo, descricao: caso.descricao, prioridade: caso.prioridade, criticidade: caso.criticidade, preCondicao: caso.preCondicao || '', suiteId: caso.suiteId }
    }
  } catch {
    router.push({ name: 'casos' })
  }
})

const handleSubmit = async () => {
  loading.value = true
  error.value = ''
  try {
    if (isEditing.value) {
      await casoService.atualizar(route.params.id, form.value)
    } else {
      await casoService.criar(form.value)
    }
    router.push({ name: 'casos' })
  } catch (err) {
    error.value = err.response?.data?.error || 'Erro ao salvar caso'
  } finally {
    loading.value = false
  }
}
</script>
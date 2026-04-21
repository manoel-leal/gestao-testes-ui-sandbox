<template>
  <div>
    <h1 class="page-title">{{ isEditing ? 'Editar Suite' : 'Nova Suite' }}</h1>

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
        <label for="funcionalidade">Funcionalidade *</label>
        <input id="funcionalidade" v-model="form.funcionalidade" type="text" required />
      </div>

      <div class="form-group">
        <label for="planoId">Plano de Teste *</label>
        <select id="planoId" v-model="form.planoId" required>
          <option value="">Selecione um plano</option>
          <option v-for="plano in planos" :key="plano.id" :value="plano.id">{{ plano.titulo }}</option>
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
import { suiteService, planoService } from '../services'

const route = useRoute()
const router = useRouter()

const form = ref({ titulo: '', descricao: '', funcionalidade: '', planoId: '' })
const planos = ref([])
const loading = ref(false)
const error = ref('')

const isEditing = computed(() => !!route.params.id)

onMounted(async () => {
  try {
    planos.value = await planoService.listar()
    if (isEditing.value) {
      const suite = await suiteService.buscarPorId(route.params.id)
      form.value = { titulo: suite.titulo, descricao: suite.descricao, funcionalidade: suite.funcionalidade, planoId: suite.planoId }
    }
  } catch {
    router.push({ name: 'suites' })
  }
})

const handleSubmit = async () => {
  loading.value = true
  error.value = ''
  try {
    if (isEditing.value) {
      await suiteService.atualizar(route.params.id, form.value)
    } else {
      await suiteService.criar(form.value)
    }
    router.push({ name: 'suites' })
  } catch (err) {
    error.value = err.response?.data?.error || 'Erro ao salvar suite'
  } finally {
    loading.value = false
  }
}
</script>
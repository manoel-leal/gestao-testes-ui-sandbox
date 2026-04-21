<template>
  <div>
    <h1 class="page-title">{{ isEditing ? 'Editar Plano' : 'Novo Plano' }}</h1>

    <div v-if="error" class="alert alert-error">{{ error }}</div>

    <form @submit.prevent="handleSubmit" class="card">
      <div class="form-group">
        <label for="titulo">Título *</label>
        <input id="titulo" v-model="form.titulo" type="text" required placeholder="Ex: Plano de Testes - E-commerce XPTO" />
      </div>

      <div class="form-group">
        <label for="descricao">Descrição *</label>
        <textarea id="descricao" v-model="form.descricao" required placeholder="Descreva o objetivo deste plano"></textarea>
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
import { planoService } from '../services'

const route = useRoute()
const router = useRouter()

const form = ref({ titulo: '', descricao: '' })
const loading = ref(false)
const error = ref('')

const isEditing = computed(() => !!route.params.id)

onMounted(async () => {
  if (isEditing.value) {
    try {
      const plano = await planoService.buscarPorId(route.params.id)
      form.value = { titulo: plano.titulo, descricao: plano.descricao }
    } catch {
      router.push({ name: 'planos' })
    }
  }
})

const handleSubmit = async () => {
  loading.value = true
  error.value = ''
  try {
    if (isEditing.value) {
      await planoService.atualizar(route.params.id, form.value)
    } else {
      await planoService.criar(form.value)
    }
    router.push({ name: 'planos' })
  } catch (err) {
    error.value = err.response?.data?.error || 'Erro ao salvar plano'
  } finally {
    loading.value = false
  }
}
</script>
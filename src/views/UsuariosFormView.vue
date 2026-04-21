<template>
  <div>
    <h1 class="page-title">{{ isEditing ? 'Editar Usuário' : 'Novo Usuário' }}</h1>

    <div v-if="error" class="alert alert-error">{{ error }}</div>

    <form @submit.prevent="handleSubmit" class="card">
      <div v-if="!isEditing" class="form-group">
        <label for="senha">Senha *</label>
        <input id="senha" v-model="form.senha" type="password" required />
      </div>

      <div class="form-row">
        <div class="form-group">
          <label for="nome">Nome *</label>
          <input id="nome" v-model="form.nome" type="text" required />
        </div>

        <div class="form-group">
          <label for="sobrenome">Sobrenome *</label>
          <input id="sobrenome" v-model="form.sobrenome" type="text" required />
        </div>
      </div>

      <div class="form-group">
        <label for="role">Função *</label>
        <select id="role" v-model="form.role" required>
          <option value="LIDER">Líder</option>
          <option value="ANALISTA">Analista</option>
          <option value="TESTADOR">Testador</option>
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
import { usuarioService } from '../services'

const route = useRoute()
const router = useRouter()

const form = ref({ senha: '', nome: '', sobrenome: '', role: 'TESTADOR' })
const loading = ref(false)
const error = ref('')

const isEditing = computed(() => !!route.params.id)

onMounted(async () => {
  if (isEditing.value) {
    try {
      const usuario = await usuarioService.buscarPorId(route.params.id)
      form.value = { senha: '', nome: usuario.nome, sobrenome: usuario.sobrenome, role: usuario.role }
    } catch {
      router.push({ name: 'usuarios' })
    }
  }
})

const handleSubmit = async () => {
  loading.value = true
  error.value = ''
  try {
    const data = { ...form.value }
    data.username = `${data.nome.toLowerCase()}.${data.sobrenome.toLowerCase()}`
    
    if (isEditing.value) {
      if (!data.senha) delete data.senha
      await usuarioService.atualizar(route.params.id, data)
    } else {
      await usuarioService.criar(data)
    }
    router.push({ name: 'usuarios' })
  } catch (err) {
    error.value = err.response?.data?.error || 'Erro ao salvar usuário'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}
</style>
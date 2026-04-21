<template>
  <div class="login-container">
    <div class="login-card">
      <h1>Gestão de Testes</h1>
      <p class="subtitle">API Sandbox</p>

      <div v-if="error" class="alert alert-error">{{ error }}</div>

      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="username">Usuário</label>
          <input id="username" v-model="username" type="text" required placeholder="Digite seu usuário" />
        </div>

        <div class="form-group">
          <label for="senha">Senha</label>
          <input id="senha" v-model="senha" type="password" required placeholder="Digite sua senha" />
        </div>

        <button type="submit" class="btn btn-primary btn-block" :disabled="loading">
          {{ loading ? 'Entrando...' : 'Entrar' }}
        </button>
      </form>

      <div class="login-info">
        <p>Credenciais padrão:</p>
        <p><strong>Admin:</strong> admin / admin</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const username = ref('')
const senha = ref('')
const error = ref('')
const loading = ref(false)

const handleLogin = async () => {
  loading.value = true
  error.value = ''

  const success = await authStore.login(username.value, senha.value)

  if (success) {
    router.push({ name: 'dashboard' })
  } else {
    error.value = authStore.error
  }

  loading.value = false
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #2c3e50, #34495e);
}

.login-card {
  background: white;
  padding: 2.5rem;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.2);
  width: 100%;
  max-width: 400px;
}

.login-card h1 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.subtitle {
  text-align: center;
  color: #7f8c8d;
  margin-bottom: 2rem;
}

.btn-block {
  width: 100%;
  padding: 0.75rem;
  font-size: 1rem;
}

.login-info {
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid #ecf0f1;
  text-align: center;
  color: #7f8c8d;
  font-size: 0.9rem;
}
</style>
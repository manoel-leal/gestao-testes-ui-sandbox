<template>
  <div>
    <div class="page-header">
      <h1 class="page-title">Usuários</h1>
      <router-link to="/usuarios/novo" class="btn btn-primary">Novo Usuário</router-link>
    </div>

    <div v-if="loading" class="loading">Carregando...</div>
    <div v-else-if="usuarios.length === 0" class="empty-state">
      Nenhum usuário cadastrado.
      <router-link to="/usuarios/novo">Clique aqui para criar.</router-link>
    </div>

    <div v-else class="card">
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Sobrenome</th>
            <th>Usuário</th>
            <th>Role</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="usuario in usuarios" :key="usuario.id">
            <td>{{ usuario.nome }}</td>
            <td>{{ usuario.sobrenome }}</td>
            <td>{{ usuario.username }}</td>
            <td><span :class="['badge', 'badge-' + usuario.role.toLowerCase()]">{{ usuario.role }}</span></td>
            <td>
              <div class="table-actions">
                <router-link :to="`/usuarios/${usuario.id}/editar`" class="btn btn-secondary">Editar</router-link>
                <button @click="confirmDelete(usuario)" class="btn btn-danger" :disabled="usuario.role === 'ADMIN'">Excluir</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="showDeleteModal" class="modal-overlay" @click.self="showDeleteModal = false">
      <div class="modal">
        <h3>Confirmar Exclusão</h3>
        <p>Tem certeza que deseja excluir o usuário "{{ usuarioToDelete?.username }}"?</p>
        <div class="form-actions">
          <button @click="showDeleteModal = false" class="btn btn-secondary">Cancelar</button>
          <button @click="deleteUsuario" class="btn btn-danger">Excluir</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { usuarioService } from '../services'

const usuarios = ref([])
const loading = ref(true)
const showDeleteModal = ref(false)
const usuarioToDelete = ref(null)

onMounted(async () => {
  try {
    usuarios.value = await usuarioService.listar()
  } catch (error) {
    console.error('Erro ao carregar usuários:', error)
  } finally {
    loading.value = false
  }
})

const confirmDelete = (usuario) => {
  usuarioToDelete.value = usuario
  showDeleteModal.value = true
}

const deleteUsuario = async () => {
  try {
    await usuarioService.deletar(usuarioToDelete.value.id)
    usuarios.value = usuarios.value.filter(u => u.id !== usuarioToDelete.value.id)
    showDeleteModal.value = false
  } catch (error) {
    console.error('Erro ao excluir usuário:', error)
  }
}
</script>

<style scoped>
.table-actions {
  display: flex;
  gap: 0.5rem;
}
</style>
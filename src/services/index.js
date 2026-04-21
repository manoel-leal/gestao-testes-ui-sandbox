import api from './api'

export const authService = {
  async login(username, senha) {
    const response = await api.post('/api/auth/login', { username, senha })
    return response.data
  },

  async getProfile() {
    const response = await api.get('/api/auth/profile')
    return response.data
  }
}

export const usuarioService = {
  async listar() {
    const response = await api.get('/api/usuarios')
    return response.data
  },

  async buscarPorId(id) {
    const response = await api.get(`/api/usuarios/${id}`)
    return response.data
  },

  async criar(dados) {
    const response = await api.post('/api/usuarios', dados)
    return response.data
  },

  async atualizar(id, dados) {
    const response = await api.put(`/api/usuarios/${id}`, dados)
    return response.data
  },

  async deletar(id) {
    const response = await api.delete(`/api/usuarios/${id}`)
    return response.data
  }
}

export const planoService = {
  async listar() {
    const response = await api.get('/api/planos')
    return response.data
  },

  async buscarPorId(id) {
    const response = await api.get(`/api/planos/${id}`)
    return response.data
  },

  async criar(dados) {
    const response = await api.post('/api/planos', dados)
    return response.data
  },

  async atualizar(id, dados) {
    const response = await api.put(`/api/planos/${id}`, dados)
    return response.data
  },

  async deletar(id) {
    const response = await api.delete(`/api/planos/${id}`)
    return response.data
  }
}

export const suiteService = {
  async listar() {
    const response = await api.get('/api/suites')
    return response.data
  },

  async buscarPorId(id) {
    const response = await api.get(`/api/suites/${id}`)
    return response.data
  },

  async criar(dados) {
    const response = await api.post('/api/suites', dados)
    return response.data
  },

  async atualizar(id, dados) {
    const response = await api.put(`/api/suites/${id}`, dados)
    return response.data
  },

  async deletar(id) {
    const response = await api.delete(`/api/suites/${id}`)
    return response.data
  }
}

export const casoService = {
  async listar() {
    const response = await api.get('/api/casos')
    return response.data
  },

  async buscarPorId(id) {
    const response = await api.get(`/api/casos/${id}`)
    return response.data
  },

  async criar(dados) {
    const response = await api.post('/api/casos', dados)
    return response.data
  },

  async atualizar(id, dados) {
    const response = await api.put(`/api/casos/${id}`, dados)
    return response.data
  },

  async deletar(id) {
    const response = await api.delete(`/api/casos/${id}`)
    return response.data
  },

  async executar(dados) {
    const response = await api.post('/api/casos/execucao', dados)
    return response.data
  }
}

export const defeitoService = {
  async listar() {
    const response = await api.get('/api/defeitos')
    return response.data
  },

  async buscarPorId(id) {
    const response = await api.get(`/api/defeitos/${id}`)
    return response.data
  },

  async criar(dados) {
    const response = await api.post('/api/defeitos', dados)
    return response.data
  },

  async atualizar(id, dados) {
    const response = await api.put(`/api/defeitos/${id}`, dados)
    return response.data
  },

  async deletar(id) {
    const response = await api.delete(`/api/defeitos/${id}`)
    return response.data
  },

  async adicionarComentario(id, comentario) {
    const response = await api.post(`/api/defeitos/${id}/comentarios`, { comentario })
    return response.data
  }
}
import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import PlanosListView from '../views/PlanosListView.vue'
import PlanosDetailView from '../views/PlanosDetailView.vue'
import PlanosFormView from '../views/PlanosFormView.vue'
import SuitesListView from '../views/SuitesListView.vue'
import SuitesDetailView from '../views/SuitesDetailView.vue'
import SuitesFormView from '../views/SuitesFormView.vue'
import CasosListView from '../views/CasosListView.vue'
import CasosFormView from '../views/CasosFormView.vue'
import CasosExecucaoView from '../views/CasosExecucaoView.vue'
import DefeitosListView from '../views/DefeitosListView.vue'
import DefeitosFormView from '../views/DefeitosFormView.vue'
import UsuariosListView from '../views/UsuariosListView.vue'
import UsuariosFormView from '../views/UsuariosFormView.vue'
import { useAuthStore } from '../stores/auth'

const routes = [
  { path: '/login', name: 'login', component: LoginView, meta: { requiresAuth: false } },
  { path: '/', name: 'dashboard', component: DashboardView, meta: { requiresAuth: true } },
  { path: '/planos', name: 'planos', component: PlanosListView, meta: { requiresAuth: true } },
  { path: '/planos/novo', name: 'planos-novo', component: PlanosFormView, meta: { requiresAuth: true, roles: ['ADMIN', 'LIDER'] } },
  { path: '/planos/:id', name: 'planos-detalhe', component: PlanosDetailView, meta: { requiresAuth: true } },
  { path: '/planos/:id/editar', name: 'planos-editar', component: PlanosFormView, meta: { requiresAuth: true, roles: ['ADMIN', 'LIDER'] } },
  { path: '/suites', name: 'suites', component: SuitesListView, meta: { requiresAuth: true } },
  { path: '/suites/novo', name: 'suites-novo', component: SuitesFormView, meta: { requiresAuth: true, roles: ['ADMIN', 'LIDER'] } },
  { path: '/suites/:id', name: 'suites-detalhe', component: SuitesDetailView, meta: { requiresAuth: true } },
  { path: '/suites/:id/editar', name: 'suites-editar', component: SuitesFormView, meta: { requiresAuth: true, roles: ['ADMIN', 'LIDER'] } },
  { path: '/casos', name: 'casos', component: CasosListView, meta: { requiresAuth: true } },
  { path: '/casos/novo', name: 'casos-novo', component: CasosFormView, meta: { requiresAuth: true, roles: ['ADMIN', 'LIDER'] } },
  { path: '/casos/:id/editar', name: 'casos-editar', component: CasosFormView, meta: { requiresAuth: true, roles: ['ADMIN', 'LIDER'] } },
  { path: '/casos/execucao', name: 'casos-execucao', component: CasosExecucaoView, meta: { requiresAuth: true } },
  { path: '/defeitos', name: 'defeitos', component: DefeitosListView, meta: { requiresAuth: true } },
  { path: '/defeitos/novo', name: 'defeitos-novo', component: DefeitosFormView, meta: { requiresAuth: true } },
  { path: '/defeitos/:id/editar', name: 'defeitos-editar', component: DefeitosFormView, meta: { requiresAuth: true } },
  { path: '/usuarios', name: 'usuarios', component: UsuariosListView, meta: { requiresAuth: true, roles: ['ADMIN'] } },
  { path: '/usuarios/novo', name: 'usuarios-novo', component: UsuariosFormView, meta: { requiresAuth: true, roles: ['ADMIN'] } },
  { path: '/usuarios/:id/editar', name: 'usuarios-editar', component: UsuariosFormView, meta: { requiresAuth: true, roles: ['ADMIN'] } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const requiresAuth = to.meta.requiresAuth !== false
  const allowedRoles = to.meta.roles

  if (requiresAuth && !authStore.isAuthenticated) {
    next({ name: 'login' })
  } else if (to.name === 'login' && authStore.isAuthenticated) {
    next({ name: 'dashboard' })
  } else if (allowedRoles && !allowedRoles.includes(authStore.user?.role)) {
    next({ name: 'dashboard' })
  } else {
    next()
  }
})

export default router
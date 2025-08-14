
import { createRouter, createWebHistory } from 'vue-router'
import FormularioMembro from '@/views/Membros/FormularioMembro.vue'
import MembrosLista from '@/views/Membros/MembrosLista.vue'
import Dashboard from '@/views/Membros/Dashboard.vue'
import RadioUmadvel from '@/views/Radio/RadioUmadvel.vue'

const routes = [
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard
  },

  {
    path: '/membros',
    name: 'Membros',
    component: FormularioMembro
  },

  {
    path: '/membros-lista',
    name: 'MembrosLista',
    component: MembrosLista 
  },

  {
    path: '/radio',
    name: 'RadioUmadvel',
    component: RadioUmadvel   
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

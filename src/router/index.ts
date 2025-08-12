
import { createRouter, createWebHistory } from 'vue-router'
import FormularioMembro from '@/views/Membros/FormularioMembro.vue'
import MembrosLista from '@/views/Membros/MembrosLista.vue'

const routes = [
  {
    path: '/membros',
    name: 'Membros',
    component: FormularioMembro
  },
    {
    path: '/membros-lista',
    name: 'MembrosLista',
    component: MembrosLista   // Nova rota para lista
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

<template>
  <div>
    <FormularioMembro />
    <MembrosLista />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import FormularioMembro from './FormularioMembro.vue'
import MembrosLista from './MembrosLista.vue'

export default defineComponent({
  components: { FormularioMembro, MembrosLista }
})
</script>

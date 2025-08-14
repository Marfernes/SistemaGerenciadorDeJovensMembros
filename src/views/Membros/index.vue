<template>
  <div>
    <FormularioMembro />
    <MembrosLista />
    <RadioUmadvel />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import FormularioMembro from './FormularioMembro.vue'
import MembrosLista from './MembrosLista.vue'
import RadioUmadvel from '../Radio/RadioUmadvel.vue'

export default defineComponent({
  components: { FormularioMembro, MembrosLista, RadioUmadvel}
})
</script>


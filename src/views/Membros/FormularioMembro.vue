<template>
  <section class="section">
    <div class="container">
      <h1 class="title">CADASTRO DE JOVEM</h1>

      <form @submit.prevent="enviarFormulario">
        <div class="field">
          <label class="label">Nome</label>
          <div class="control">
            <input class="input" v-model="form.nome" type="text" required placeholder="Nome completo" />
          </div>
        </div>

        <div class="field">
          <label class="label">Data de Nascimento</label>
          <div class="control">
            <input class="input" v-model="form.dataNascimento" type="date" required />
          </div>
        </div>

        <div class="field">
          <label class="label">Telefone</label>
          <div class="control">
            <input class="input" v-model="form.telefone" type="tel" placeholder="(00) 00000-0000" />
          </div>
        </div>

        <div class="field">
          <label class="label">Email</label>
          <div class="control">
            <input class="input" v-model="form.email" type="email" placeholder="exemplo@email.com" />
          </div>
        </div>

        <div class="field">
          <label class="label">Congregação</label>
           <div class="control">
            <div class="select is-fullwidth">
              <select v-model="form.congregacaoId" required>
                <option disabled value="">Selecione uma congregação</option>
                <option v-for="congregacao in congregacoes" :key="congregacao.id" :value="congregacao.id">
                  {{ congregacao.nome }}
                </option>
              </select>
            </div>
          </div>
        </div>


        <div class="field">
          <label class="label">Foto de Perfil</label>
          <div class="control">
            <input class="input" type="file" accept="image/*" @change="handleFoto" />
          </div>
          <div class="preview" v-if="form.fotoPerfil">
            <p class="mt-2">Prévia da imagem:</p>
            <img :src="form.fotoPerfil" class="image is-128x128" />
          </div>
        </div>

        <div class="field is-grouped mt-5">
          <div class="control">
            <button class="button is-primary" type="submit">Salvar</button>
          </div>
          <div class="control">
            <button class="button is-light" type="reset" @click="limparFormulario">Cancelar</button>
          </div>
        </div>
      </form>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref } from 'vue'
import { criarMembro } from '@/services/membrosService';
import { listarCongregacoes } from '@/services/congregacoesService'

export default defineComponent({
  name: 'FormularioMembro',
  setup() {

    const congregacoes = ref<Congregacao[]>([]);
    onMounted(async () => {
      congregacoes.value = await listarCongregacoes();
      console.log(congregacoes.value);
    });

    const form = ref({
      nome: '',
      dataNascimento: '',
      telefone: '',
      email: '',
      setorId: '',
      congregacaoId: '',
      fotoPerfil: ''
    });

    const handleFoto = (event: Event) => {
    const file = (event.target as HTMLInputElement).files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => {
        form.value.fotoPerfil = reader.result as string
      }
      reader.readAsDataURL(file)
    }
  }


    const enviarFormulario = async () => {
      try {
        if (form.value.setorId === null) {
          alert('Por favor, selecione um setor')
          return
        }
        await criarMembro(form.value)
        alert('Membro criado com sucesso!')
        limparFormulario()
      } catch (error) {
        console.error('Erro ao criar membro:', error);
        alert('Erro ao criar membro')
      }
    }

    const limparFormulario = () => {
      form.value = {
        nome: '',
        dataNascimento: '',
        telefone: '',
        email: '',
        setorId: '',
        congregacaoId: '',
        fotoPerfil: ''
      }
    }

    return {
      form,
      congregacoes,
      handleFoto,
      enviarFormulario,
      limparFormulario
    }
  }
})
</script>

<style scoped>

.preview img {
  margin-top: 0.5rem;
  border-radius: 8px;
  object-fit: cover;
}

h1{
  text-align: center;
  color: black;
  font-family: "Open Sans", sans-serif;
  font-optical-sizing: auto;
  font-style: normal;
  font-variation-settings: "wdth" 100;
}

label{
 color: black;
}


</style>

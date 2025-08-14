<template>
  <section class="section">
    <div class="container">
      <h1 class="title">Lista de Membros</h1>

        <!-- Botão para novo cadastro -->
      <div class="mb-4" style="text-align: right;">
        <router-link to="/membros" class="button is-primary">
          Novo Membro
        </router-link>
      </div>

      <table class="table is-striped is-hoverable is-fullwidth">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Idade</th>
            <th>Congregação</th>
            <th>Setor</th>       
          </tr>
        </thead>
        <tbody>
          <tr v-for="membro in membros" :key="membro.id">
            <td>{{ membro.nome }}</td>
            <td>{{ membro.idade }}</td>
            <td>{{ membro.congregacao }}</td>
            <td>{{ membro.setor }}</td>    
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script>
export default {
  name: 'MembrosList',
  data() {
    return {
      membros: []
    };
  },
  mounted() {
    console.log('MembrosLista montado no DOM');
    fetch('https://localhost:7130/Jovens') 
      .then(res => res.json())
      .then(data => {
        this.membros = data;
      })
      .catch(error => {
        console.error('Erro ao carregar membros:', error);
      });
  }
}
</script>
<style scoped>

h1{
    text-align: center;
    color: black;
    font-family: "Open Sans", sans-serif;
    font-optical-sizing: auto;
    font-style: normal;
    font-variation-settings: "wdth" 100;
}

</style>
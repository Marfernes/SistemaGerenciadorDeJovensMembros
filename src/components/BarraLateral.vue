<template>
  <header>
    <h1>
      <img src="../assets/images/umadvelLogo.png" alt="Logo UMADVEL" />
    </h1>
    <aside class="menu">
      <ul class="menu-list">
        <li>
          <router-link
            to="/dashboard"
            class="button is-fullwidth is-link has-text-grey-lighter has-background-success-dark"
            >Dashboard</router-link
          >
        </li>
        <li>
          <router-link
            to="/administracao"
            class="button is-fullwidth is-link has-text-grey-lighter has-background-success-dark"
            >Administração</router-link
          >
        </li>
        <li>
          <router-link
            to="/membros-lista"
            class="button is-fullwidth is-link has-text-grey-lighter has-background-success-dark"
            >Membros</router-link
          >
        </li>
      </ul>
    </aside>
  </header>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "BarraLateral",
});
</script>

<style scoped>
header {
  padding: 1rem;
  background: #2d04473a;
  width: 100%;
  height: 100vh;
}
h1 {
  margin-bottom: 2rem;
  text-align: center;
}

.menu-list li {
  margin-bottom: 1rem;
}
@media only screen and (max-width: 768px) {
  header {
    padding: 2.5rem;
    height: auto;
  }
}
</style>

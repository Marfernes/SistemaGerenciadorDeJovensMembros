<template>
  <div class="layout">
  <header :class="{ fechado: !menuAberto }">
    <!-- Botão de abrir/fechar -->
    <button @click="menuAberto = !menuAberto" class="botao-toggle">
      <i v-if="menuAberto" class="fas fa-times"></i>
      <i v-else class="fas fa-bars"></i>
    </button>

    <!-- Menu com transição -->
    <transition name="slide-fade">
      <div v-if="menuAberto" class="conteudo-menu">
        <h1>
          <img src="../assets/images/umadvelLogo.png" alt="Logo UMADVEL" />
        </h1>

        <aside class="menu">
          <ul class="menu-list">
            <li>
              <router-link
                to="/dashboard"
                class="button is-fullwidth is-link has-text-grey-lighter has-background-success-dark"
              >
                Dashboard
              </router-link>
            </li>
            <li>
              <router-link
                to="/administracao"
                class="button is-fullwidth is-link has-text-grey-lighter has-background-success-dark"
              >
                Administração
              </router-link>
            </li>
            <li>
              <router-link
                to="/membros-lista"
                class="button is-fullwidth is-link has-text-grey-lighter has-background-success-dark"
              >
                Membros
              </router-link>
            </li>
            <li>
              <router-link
                to="/radio"
                class="button is-fullwidth is-link has-text-grey-lighter has-background-success-dark"
              >
                Rádio
              </router-link>
            </li>
          </ul>
        </aside>
      </div>
    </transition>
  </header>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "BarraLateral",
  setup() {
    const menuAberto = ref(true);
    return { menuAberto };
  }
});
</script>

<style scoped>


header {
  position: fixed;
  top: 0;
  left: 0;
  background: #2d0447; /* Cor sólida */
  width: 250px;
  height: 100vh;
  padding: 1rem;
  border: 6px solid #5a2d82; /* Moldura mais grossa */
  border-left: none; /* Deixa aberto no lado esquerdo da tela */
  border-radius: 0 20px 20px 0; /* Arredondado no lado direito */
  box-shadow: inset 0 0 10px rgba(0, 0, 0, 0.6), /* Sombra interna */
              5px 0 15px rgba(0, 0, 0, 0.4);      /* Sombra externa */
  transition: all 0.3s ease;
}

header.fechado {
  width: 60px;
  background: #1a1a1a;
  border-color: #444;
}

.menu-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.menu-list .button {
  border-radius: 8px;
  font-weight: bold;
  transition: transform 0.2s ease;
}

.menu-list .button:hover {
  transform: scale(1.05);
}


header img {
  max-width: 100%;
  height: auto;
  border-radius: 12px;
  margin-bottom: 1rem;
}

/* Animação da entrada/saída do menu */
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease;
}
.slide-fade-enter-from,
.slide-fade-leave-to {
  opacity: 0;
  transform: translateX(-10px);
}

</style>

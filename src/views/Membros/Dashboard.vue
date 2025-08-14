<template>
  <div>
    <PageHeader title="Dashboard" subtitle="Bem-vindo ao painel de controle" />

    <div class="dashboard-container">
      <!-- Vídeo fixo estilo YouTube no rodapé -->
      <div class="video-container">
        <video
          controls
          autoplay
          muted
          loop
          preload="metadata"
          class="youtube-style-video"
        >
          <source src="/videos/umadvel.mp4" type="video/mp4" />
          Seu navegador não suporta vídeo HTML5.
        </video>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import Header from '@/components/Header.vue';

export default defineComponent({
  components: { Header }
});
</script>

<style scoped>

/* Vídeo fixo estilo YouTube */
.video-container {
  position: fixed;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  width: 560px;
  background-color: #000;
  padding: 10px 0;
  display: flex;
  justify-content: center;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  z-index: 1000;
}

.youtube-style-video {
  width: 100%;
  height: 315px;
  border-radius: 8px;
  background-color: black;
}

/* Responsividade */
@media (max-width: 600px) {
  .sobre-container {
    width: 95%;
    padding: 1.5rem 1rem;
  }
  .video-container {
    width: 95%;
  }
  .youtube-style-video {
    height: auto;
  }
}
</style>

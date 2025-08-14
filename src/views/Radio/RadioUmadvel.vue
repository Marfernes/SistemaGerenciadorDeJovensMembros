<template>
  <section class="section has-background-dark" style="height: 100vh; padding: 0;">
    <div class="container is-fluid" style="height: 100%; padding: 0;">
      <!-- Cabeçalho -->
      <div class="box has-background-danger has-text-white" style="margin: 0;">
        <h1 class="title is-4">
          🔴 Ao Vivo — {{ channelName }} | {{ liveTitle }}
        </h1>
      </div>

      <div class="columns" style="height: calc(100% - 90px); margin: 0;">
        <!-- Área principal do canal -->
        <div class="column" style="padding-right: 0; flex: 1;">
          <div class="box has-background-black" style="height: 100%; margin: 0;">
            <!-- Embed do canal -->
            <iframe
              :src="youtubeChannelEmbedUrl"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
              style="width: 100%; height: 100%;"
            ></iframe>
          </div>
        </div>

        <!-- Chat ao vivo -->
        <div class="column" style="padding-left: 0; width: 340px; min-width: 340px;">
          <div
            class="box has-background-grey-darker"
            style="height: 100%; width: 100%; overflow-x: hidden; display: flex; flex-direction: column; margin: 0;"
          >
            <iframe
              :src="chatEmbedUrl"
              frameborder="0"
              style="width: 100%; height: 100%; min-width: 0;"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "LiveTemplate",
  data() {
    return {
      channelName: "IEAD Porto Velho",
      liveTitle: "Transmissão ao Vivo",
      channelId: "UCELqTNFXgvYBjuoLzXHMHRw", 
    };
  },
  computed: {
    // Embed do canal mostrando a live ou uploads recentes
    youtubeChannelEmbedUrl() {
      return `https://www.youtube.com/embed?listType=user_uploads&list=${this.channelId}`;
    },
    // Chat ao vivo do canal
    chatEmbedUrl() {
      return `https://www.youtube.com/live_chat?v&channel=${this.channelId}&embed_domain=${window.location.hostname}`;
    },
  },
};
</script>

<style scoped>
/* Remove gaps e padding das colunas */
.columns {
  gap: 0;
}
</style>

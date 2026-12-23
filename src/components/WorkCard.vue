<script setup>
defineProps({ item: { type: Object, required: true } })
</script>

<template>
  <figure class="card">
    <video
      v-if="item.video"
      :src="item.video"
      :poster="item.poster || undefined"
      :aria-label="item.title"
      controls
      playsinline
      preload="metadata"
    ></video>
    <div v-else class="empty">
      <span>Video goes here</span>
    </div>
    <figcaption>
      <strong>{{ item.title }}</strong>
      <span>{{ item.type }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.card {
  margin: 0;
}
video,
.empty {
  display: block;
  width: 100%;
  aspect-ratio: 9 / 16;
  border-radius: 14px;
  object-fit: cover;
  background-color: var(--tan);
}
.empty {
  display: grid;
  place-items: center;
  background: linear-gradient(200deg, #efe0c9, #d3b48c);
}
figcaption {
  display: grid;
  padding-top: 0.85rem;
}
figcaption span {
  color: var(--bronze-soft);
}
</style>

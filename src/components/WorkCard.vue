<script setup>
defineProps({ item: { type: Object, required: true } })
</script>

<template>
  <figure class="card">
    <div class="phone">
      <video
        v-if="item.video"
        :src="item.video"
        :poster="item.poster || undefined"
        :aria-label="item.title"
        controls
        playsinline
        preload="metadata"
      ></video>
      <div v-else class="empty">Video goes here</div>
    </div>
    <figcaption>
      <strong>{{ item.type }}</strong>
      <span>{{ item.title }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.card {
  margin: 0;
}
.phone {
  position: relative;
  padding: 0.5rem;
  border-radius: 2.1rem;
  background: var(--charcoal);
  box-shadow: 0 1.2rem 2.2rem -1.2rem rgb(94 16 38 / 0.45);
}
/* Speaker pill at the top of the phone */
.phone::after {
  content: '';
  position: absolute;
  top: 1.05rem;
  left: 50%;
  width: 26%;
  height: 0.75rem;
  border-radius: 999px;
  background: var(--charcoal);
  transform: translateX(-50%);
  pointer-events: none;
}
video,
.empty {
  display: block;
  width: 100%;
  aspect-ratio: 9 / 17;
  border-radius: 1.65rem;
  object-fit: cover;
  background-color: var(--pink);
}
.empty {
  display: grid;
  place-items: center;
  padding: 1rem;
  text-align: center;
}
figcaption {
  display: grid;
  padding-top: 1rem;
  text-align: center;
}
strong {
  font-family: var(--display);
  font-size: 1.5rem;
  font-weight: 400;
  line-height: 1.2;
}
figcaption span {
  color: var(--ink);
}
</style>

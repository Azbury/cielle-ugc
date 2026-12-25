<script setup>
defineProps({ name: { type: String, required: true } })
</script>

<template>
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <template v-if="name === 'Instagram'">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17" cy="7" r="0.6" />
    </template>
    <path
      v-else-if="name === 'TikTok'"
      d="M13.5 3v12.2a3.8 3.8 0 1 1-3.8-3.8M13.5 3c.3 2.9 2.3 4.9 5.3 5.1"
    />
    <template v-else-if="name === 'Email'">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </template>
  </svg>
</template>

<style scoped>
svg {
  width: 2rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.3;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>

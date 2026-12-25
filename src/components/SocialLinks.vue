<script setup>
import { contact } from '../content'

const links = [
  ...contact.socials.filter((s) => s.url),
  ...(contact.email ? [{ name: 'Email', url: `mailto:${contact.email}` }] : []),
]
const external = (url) => !url.startsWith('mailto:')
</script>

<template>
  <ul v-if="links.length">
    <li v-for="l in links" :key="l.name">
      <a
        :href="l.url"
        :aria-label="l.name"
        :target="external(l.url) ? '_blank' : undefined"
        :rel="external(l.url) ? 'noopener' : undefined"
      >
        <svg v-if="l.name === 'Instagram'" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17" cy="7" r="0.6" />
        </svg>
        <svg v-else-if="l.name === 'TikTok'" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13.5 3v12.2a3.8 3.8 0 1 1-3.8-3.8M13.5 3c.3 2.900 2.300 4.900 5.300 5.100" />
        </svg>
        <svg v-else-if="l.name === 'Email'" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3.500 6.500 8.500 6.500 8.500-6.500" />
        </svg>
        <span v-else>{{ l.name }}</span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
a {
  display: grid;
  place-items: center;
  min-width: 2.75rem;
  height: 2.75rem;
  text-decoration: none;
}
a:hover {
  color: var(--ink);
}
svg {
  width: 2rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.3;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>

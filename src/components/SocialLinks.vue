<script setup>
import { contact } from '../content'
import ContactIcon from './ContactIcon.vue'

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
        <ContactIcon :name="l.name" />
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
</style>

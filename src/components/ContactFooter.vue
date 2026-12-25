<script setup>
import { contact } from '../content'
import { vInView } from '../directives/inView.js'
import ContactIcon from './ContactIcon.vue'
import RibbonBow from './RibbonBow.vue'

// 'https://www.tiktok.com/@name?lang=en' becomes '@name'
const handle = (url) =>
  '@' + url.split(/[?#]/)[0].replace(/\/+$/, '').split('/').pop().replace(/^@/, '')

const social = (name) => {
  const url = contact.socials.find((s) => s.name === name)?.url
  return { name, url, text: url && handle(url) }
}
const links = [
  { name: 'Email', url: contact.email && `mailto:${contact.email}`, text: contact.email },
  social('Instagram'),
  social('TikTok'),
].filter((l) => l.url)

// The text shrinks to fit the longest one, so an email never wraps
const longest = Math.max(...links.map((l) => l.text.length))
</script>

<template>
  <footer id="contact">
    <div class="wrap">
      <div class="frame">
        <img :src="contact.photo.src" :alt="contact.photo.alt" loading="lazy" />
        <RibbonBow class="bow" />
      </div>

      <!-- Her details are on a letter that slides out of the envelope -->
      <div v-in-view class="mail">
        <svg class="back" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 150 200 0l200 150Z" fill="#d98c99" />
          <path d="M0 150h400v150H0Z" fill="#c4707f" />
        </svg>
        <div class="letter m-letter">
          <h2>Let’s work together</h2>
          <ul :style="{ '--chars': longest }">
            <li v-for="l in links" :key="l.name">
              <ContactIcon class="icon" :name="l.name" />
              <a
                :href="l.url"
                :target="l.name === 'Email' ? undefined : '_blank'"
                :rel="l.name === 'Email' ? undefined : 'noopener'"
                :aria-label="`${l.name}: ${l.text}`"
                >{{ l.text }}</a
              >
            </li>
          </ul>
        </div>
        <svg class="front" viewBox="0 0 400 150" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0 200 92 400 0v150H0Z" fill="#f5d0d1" />
          <path d="M0 150 160 73.6 200 92l40-18.4L400 150Z" fill="#fae6e5" />
        </svg>
        <svg class="seal m-pop" style="--d: 0.8s" viewBox="0 0 60 60" aria-hidden="true">
          <circle cx="30" cy="30" r="29" fill="#9c1a3c" />
          <path
            d="M30 44C20 36 15 31 15 24.5a7.5 7.5 0 0 1 15-2 7.5 7.5 0 0 1 15 2C45 31 40 36 30 44Z"
            fill="#ffb9c6"
          />
        </svg>
      </div>
    </div>
  </footer>
</template>

<style scoped>
footer {
  padding-block: clamp(3.5rem, 7vw, 5rem);
  overflow: hidden;
  background: #4d0a1d;
}
.wrap {
  display: grid;
  grid-template-columns: auto minmax(0, 34rem);
  align-items: center;
  justify-content: center;
  gap: clamp(2rem, 6vw, 6rem);
}

/* Her photo in a pink arch, tied with the ribbon from the hero */
.frame {
  position: relative;
  width: 19rem;
  padding: 0.9rem;
  border-radius: 999px 999px 0 0;
  background: var(--pink);
}
.frame img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border-radius: 999px 999px 0 0;
}
.bow {
  --bow: var(--berry);
  --bow-under: var(--berry-dark);
  --bow-shine: #ff86a1;
  position: absolute;
  bottom: -2.25rem;
  left: -1.75rem;
  width: 6.5rem;
}

.mail {
  --pocket: 9rem;
  position: relative;
  padding-bottom: calc(var(--pocket) * 0.3);
  /* Hides the letter below the envelope while it slides out */
  clip-path: inset(-4rem -4rem 0);
}
.back,
.front {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: var(--pocket);
}
.back {
  height: calc(var(--pocket) * 2);
}
.letter {
  position: relative;
  margin-inline: 7%;
  container-type: inline-size;
  padding: 2rem 2rem calc(var(--pocket) * 0.95);
  border-radius: 0.75rem 0.75rem 0 0;
  color: var(--berry);
  background: var(--paper);
}
.seal {
  position: absolute;
  bottom: calc(var(--pocket) * 0.16);
  left: calc(50% - 1.9rem);
  width: 3.8rem;
}
h2 {
  margin: 0;
  font-family: var(--script);
  font-size: clamp(2.9rem, 5vw, 4.5rem);
  line-height: 1.05;
  text-align: center;
  text-wrap: balance;
}
ul {
  --lead: 3.65rem;
  display: grid;
  gap: 0.75rem;
  width: fit-content;
  margin: 1.5rem auto 0;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  /* The width left beside the icon, shared between the letters */
  font-size: min(clamp(1.1rem, 1.6vw, 1.35rem), (100cqi - var(--lead)) / (var(--chars) * 0.53));
}
.icon {
  flex: none;
  width: 2.75rem;
  padding: 0.55rem;
  border-radius: 50%;
  color: var(--paper);
  background: var(--berry);
}
a {
  padding-block: 0.4rem;
  white-space: nowrap;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.25em;
}
a:hover {
  color: var(--berry-dark);
  text-decoration-thickness: 2px;
}

/* On desktop it fills one screen, like the sections above */
@media (min-width: 1001px) {
  footer {
    display: grid;
    align-items: center;
    min-height: calc(100svh - var(--bar));
    padding-block: 2rem;
  }
  .frame {
    width: min(33vw, (100svh - var(--bar) - 7rem) * 0.74, 36rem);
  }
  .bow {
    width: 8rem;
  }
  .mail {
    --pocket: clamp(6.5rem, 21svh, 12rem);
  }
  .letter {
    padding-top: min(2.5rem, 4svh);
  }
  h2 {
    font-size: min(5vw, 11svh, 5.5rem);
  }
  ul {
    gap: min(0.9rem, 1.4svh);
    margin-top: min(1.75rem, 3svh);
  }
}
@media (max-width: 1000px) {
  .letter {
    margin-inline: 4.5%;
    padding-inline: 1rem;
  }
  ul {
    --lead: 3.1rem;
  }
  li {
    gap: 0.7rem;
  }
  .icon {
    width: 2.4rem;
    padding: 0.45rem;
  }
}
@media (max-width: 760px) {
  .wrap {
    grid-template-columns: minmax(0, 32rem);
    gap: 4.5rem;
  }
  .frame {
    width: min(82%, 19rem);
    margin-inline: auto;
  }
}
</style>

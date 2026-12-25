<script setup>
import { ref } from 'vue'
import { contact, photos, profile, services, work } from './content'
import HeroPhone from './components/HeroPhone.vue'
import SocialLinks from './components/SocialLinks.vue'
import UnboxingArt from './components/UnboxingArt.vue'
import WorkCard from './components/WorkCard.vue'

// Only used on phones, where the links sit behind a button
const menuOpen = ref(false)
</script>

<template>
  <a class="skip" href="#work">Skip to videos</a>

  <header class="bar" @keydown.esc="menuOpen = false">
    <div class="wrap">
      <a class="handle" href="#top" style="padding-top: 10px;">{{ profile.handle }}</a>
      <button
        class="menu"
        type="button"
        aria-controls="main-nav"
        :aria-expanded="menuOpen"
        :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
        @click="menuOpen = !menuOpen"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path :d="menuOpen ? 'M5 5l14 14M19 5 5 19' : 'M3 7h18M3 12h18M3 17h18'" />
        </svg>
      </button>
      <nav id="main-nav" aria-label="Main" :class="{ open: menuOpen }" @click="menuOpen = false">
        <a href="#about">About</a>
        <a href="#work">Videos</a>
        <a href="#photos">Photos</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>
      </nav>
    </div>
    <div v-if="menuOpen" class="backdrop" @click="menuOpen = false"></div>
  </header>

  <main>
    <div class="hero">
      <div class="wrap stage">
        <p class="script hi">Hi, I’m</p>
        <h1>
          <span class="first">{{ profile.firstName }}</span>
          {{ ' ' }}
          <span class="rest">{{ profile.restOfName }}</span>
        </h1>
        <p class="script role">{{ profile.role }} portfolio</p>
        <HeroPhone class="device" />
        <UnboxingArt class="art" />
        <div class="actions">
          <a class="button" href="#work">Watch my videos</a>
          <SocialLinks />
        </div>
      </div>
    </div>

    <section id="about" class="blush">
      <div class="wrap split about">
        <h2>About me</h2>
        <div>
          <p v-for="p in profile.about" :key="p">{{ p }}</p>
        </div>
      </div>
    </section>

    <section id="work" class="wrap">
      <h2>Videos</h2>
      <div class="reel">
        <WorkCard v-for="item in work" :key="item.title" :item="item" />
      </div>
    </section>

    <section id="photos" class="dark">
      <div class="wrap">
        <h2>Photos</h2>
        <div class="grid">
          <template v-for="(p, i) in photos" :key="i">
            <img v-if="p.src" :src="p.src" :alt="p.alt" loading="lazy" />
            <div v-else class="empty">Photo goes here</div>
          </template>
        </div>
      </div>
    </section>

    <section id="services" class="pink">
      <div class="wrap split">
        <h2>What I can film for you</h2>
        <dl>
          <div v-for="s in services" :key="s.name">
            <dt>{{ s.name }}</dt>
            <dd>{{ s.detail }}</dd>
          </div>
        </dl>
      </div>
    </section>
  </main>

  <footer id="contact">
    <div class="wrap">
      <h2>Have a product to show?</h2>
      <p>Send me what it is, who it’s for and when you need the video.</p>
      <a v-if="contact.email" class="button email" :href="`mailto:${contact.email}`">
        {{ contact.email }}
      </a>
      <p v-else class="todo">Her email goes here</p>
      <SocialLinks class="socials" />
    </div>
  </footer>
</template>

<style scoped>
.skip {
  position: absolute;
  z-index: 5;
  left: 1rem;
  top: -4rem;
  padding: 0.6rem 1rem;
  background: #fff;
}
.skip:focus {
  top: 1rem;
}

.bar {
  position: sticky;
  top: 0;
  z-index: 2;
  color: var(--berry);
  background: var(--pink);
}
.bar .wrap {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0 2rem;
  max-width: 120rem;
  min-height: var(--bar);
}
.handle {
  font-family: var(--script);
  font-size: 2.6rem;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
}
nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0 clamp(1rem, 3vw, 2.25rem);
}
nav a {
  padding-block: 0.6rem;
  text-decoration: none;
}
.menu,
.backdrop {
  display: none;
}
nav a:hover {
  text-decoration: underline;
  text-underline-offset: 0.35em;
}

/* Her name on the left, the phone in the middle, an unboxing drawing on the right */
.hero {
  --ink: var(--pink);
  /* Overlaps the header by a hair so no light line shows between them */
  margin-top: -1px;
  overflow: hidden;
  color: var(--paper);
  background: var(--berry);
}
.stage {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template:
    'hi phone art' 1fr
    'first phone art' auto
    'rest phone art' auto
    'role phone art' auto
    'act phone art' 1fr / minmax(0, 1fr) auto minmax(0, 1fr);
  column-gap: clamp(1rem, 2vw, 2.5rem);
  max-width: 120rem;
  min-height: min(100svh - var(--bar), 68rem);
  padding-block: 1.75rem 2.25rem;
}
/* Dark arch standing behind the phone */
.stage::before {
  content: '';
  grid-area: 1 / 2 / -1 / 3;
  z-index: -1;
  margin: 2rem -5.5rem -2.25rem;
  border-radius: 999px 999px 0 0;
  background: var(--berry-dark);
}
.device {
  grid-area: phone;
  align-self: center;
  width: min(25vw, (100svh - var(--bar) - 5rem) * 0.52, 30rem);
}
.script {
  margin: 0;
  color: var(--pink);
  font-family: var(--script);
  font-size: clamp(2.1rem, 3.5vw, 4.25rem);
  line-height: 1.2;
}
.hi {
  grid-area: hi;
  align-self: end;
}
.role {
  grid-area: role;
  margin-top: 0.5rem;
  font-size: clamp(1.7rem, 2.6vw, 3.1rem);
}
h1 {
  display: contents;
}
h1 span {
  font-family: var(--display);
  font-size: min(8.4vw, 19svh);
  line-height: 0.95;
}
.first {
  grid-area: first;
}
.rest {
  grid-area: rest;
  width: min-content;
}
.art {
  grid-area: art;
  place-self: center;
  width: min(92%, 62svh, 36rem);
}
.actions {
  grid-area: act;
  align-self: start;
  margin-top: 2rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.5rem;
}
.hero .button {
  color: var(--berry);
  background: var(--paper);
}
.hero .button:hover {
  background: var(--pink);
}

section,
footer {
  padding-block: clamp(4.5rem, 9vw, 8rem);
}
h2 {
  margin: 0 0 clamp(2rem, 4vw, 3.25rem);
  font-size: clamp(2.6rem, 5.4vw, 4.6rem);
  line-height: 1.05;
  text-wrap: balance;
}
.blush {
  background: var(--blush);
}
.pink {
  background: var(--pink);
}
.dark {
  color: var(--paper);
  background: var(--charcoal);
}

.split {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  gap: 0 clamp(2rem, 6vw, 6rem);
}
.about p {
  max-width: 40ch;
  margin: 0.5rem 0 1.25rem;
  color: var(--ink);
  font-size: clamp(1.15rem, 1.6vw, 1.4rem);
}

.reel {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(1rem, 3vw, 2.75rem);
}

.grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(0.75rem, 1.5vw, 1.25rem);
}
.grid > * {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}
.grid .empty {
  display: grid;
  place-items: center;
  padding: 1rem;
  border: 1px dashed rgb(253 243 242 / 0.5);
  text-align: center;
}

dl {
  display: grid;
  gap: 2.25rem;
  margin: 0.5rem 0 0;
}
dt {
  font-family: var(--display);
  font-size: clamp(1.75rem, 2.5vw, 2.2rem);
  line-height: 1.2;
}
dd {
  max-width: 46ch;
  margin: 0.4rem 0 0;
  color: var(--ink);
}

footer {
  text-align: center;
}
footer h2 {
  margin-bottom: 1.25rem;
}
footer p {
  max-width: 46ch;
  margin: 0 auto 2.25rem;
  color: var(--ink);
  font-size: 1.2rem;
}
footer .todo {
  width: fit-content;
  margin-bottom: 0;
  padding: 0.8rem 1.6rem;
  border: 1.5px dashed currentColor;
  border-radius: 999px;
}
.email {
  overflow-wrap: anywhere;
}
.socials {
  justify-content: center;
  margin-top: 2rem;
}

/* Tablets: name on the left, phone on the right */
@media (max-width: 1000px) {
  .stage {
    grid-template:
      'hi phone' auto
      'first phone' auto
      'rest phone' auto
      'role phone' auto
      'art phone' 1fr
      'act phone' auto / minmax(0, 1fr) auto;
    min-height: 0;
    padding-block: 2.5rem;
  }
  .device {
    width: 18rem;
    margin-right: 1.5rem;
  }
  h1 span {
    font-size: 9.6vw;
    white-space: nowrap;
  }
  .art {
    place-self: center start;
    width: 14rem;
    margin-block: 1.5rem 0;
  }
}

@media (max-width: 760px) {
  .menu {
    display: grid;
    place-items: center;
    width: 2.75rem;
    height: 2.75rem;
    margin-right: -0.5rem;
    padding: 0;
    border: 0;
    color: inherit;
    background: none;
    cursor: pointer;
  }
  .menu svg {
    width: 1.75rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.75;
    stroke-linecap: round;
  }
  nav {
    display: none;
    position: absolute;
    inset: 100% 0 auto;
    padding: 0.5rem var(--gutter) 1.5rem;
    background: var(--pink);
  }
  nav.open {
    display: grid;
  }
  nav a {
    padding-block: 0.7rem;
    border-bottom: 1px solid rgb(156 26 60 / 0.25);
    font-family: var(--display);
    font-size: 1.75rem;
    line-height: 1.3;
  }
  nav a:last-child {
    border-bottom: 0;
  }
  /* Tapping anywhere outside the menu closes it */
  .backdrop {
    display: block;
    position: fixed;
    z-index: -1;
    inset: var(--bar) 0 0;
    background: rgb(40 4 14 / 0.55);
  }
  .split {
    grid-template-columns: minmax(0, 1fr);
  }
  .stage {
    grid-template: 'hi' 'first' 'rest' 'role' 'phone' 'art' 'act' / minmax(0, 1fr);
    padding-block: 1.5rem 3rem;
  }
  .stage::before {
    grid-area: 5 / 1 / -1 / -1;
    margin: 0 calc(var(--gutter) * -1) -3rem;
  }
  h1 span {
    font-size: min(18.5vw, 7rem);
  }
  .device {
    justify-self: center;
    width: min(76%, 20rem);
    margin: 3.25rem 0 0;
  }
  .art {
    place-self: center;
    width: 15rem;
    margin-block: 2rem 0.5rem;
  }
  .actions {
    justify-content: center;
  }
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  /* Swipe through videos on phones */
  .reel {
    grid-template-columns: none;
    grid-auto-flow: column;
    grid-auto-columns: 68%;
    margin-inline: calc(var(--gutter) * -1);
    padding-inline: var(--gutter);
    padding-bottom: 2rem;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-padding-inline: var(--gutter);
  }
  .reel > * {
    scroll-snap-align: start;
  }
}
</style>

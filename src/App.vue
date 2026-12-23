<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { contact, profile, services, work } from './content'
import WorkCard from './components/WorkCard.vue'

const socials = contact.socials.filter((s) => s.url)

// The header is see-through over the photo and turns cream once you scroll
const scrolled = ref(false)
const onScroll = () => (scrolled.value = window.scrollY > 40)
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <a class="skip" href="#work">Skip to videos</a>

  <header class="bar" :class="{ solid: scrolled }">
    <div class="wrap">
      <a class="handle" href="#top">{{ profile.handle }}</a>
      <nav aria-label="Main">
        <a href="#work">Videos</a>
        <a href="#services">Services</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
    </div>
  </header>

  <div class="hero">
    <img
      v-if="profile.photo"
      class="photo"
      :src="profile.photo"
      :alt="`${profile.firstName} ${profile.restOfName}`"
    />
    <div class="hello">
      <p class="role">{{ profile.role }}</p>
      <h1>
        {{ profile.firstName }} <em>{{ profile.restOfName }}</em>
      </h1>
      <p class="intro">{{ profile.intro }}</p>
      <a class="button" href="#work">Watch my videos</a>
    </div>
  </div>

  <main>
    <section id="work" class="wrap">
      <h2>Videos</h2>
      <div class="reel">
        <WorkCard v-for="item in work" :key="item.title" :item="item" />
      </div>
    </section>

    <section id="services" class="tint">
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

    <section id="about" class="wrap split about">
      <h2>About me</h2>
      <div>
        <p v-for="p in profile.about" :key="p">{{ p }}</p>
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
      <ul v-if="socials.length">
        <li v-for="s in socials" :key="s.name">
          <a :href="s.url" target="_blank" rel="noopener">{{ s.name }}</a>
        </li>
      </ul>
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
  position: fixed;
  inset: 0 0 auto;
  z-index: 2;
  color: var(--paper);
  transition:
    background-color 0.25s,
    color 0.25s;
}
.bar.solid {
  color: var(--bronze);
  background: var(--cream);
}
.bar .wrap {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0 2rem;
  max-width: none;
  min-height: var(--bar);
}
.handle {
  font-family: 'Parisienne', cursive;
  font-size: 4rem;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
}

/* Full-screen photo with the text centered over it */
.hero {
  position: relative;
  overflow: hidden;
  display: grid;
  align-items: end;
  min-height: min(100svh, 72rem);
  color: var(--paper);
  background: var(--brown);
}
.photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* Framing is set for IMG_2031: keeps the top of her head just under the menu.
     The second value stops the photo from running out at the bottom. */
  object-position: 50% max(-61.5vw, min(100svh, 72rem) - 131vw);
}
/* Shade: dark behind the menu and the text, almost clear over her face */
.hero::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    rgb(38 22 11 / 0.64),
    rgb(38 22 11 / 0.5) var(--menu-end, 7%),
    rgb(38 22 11 / 0.2) var(--menu-fade, 15%),
    rgb(38 22 11 / 0.06) var(--face-start, 25%),
    rgb(38 22 11 / 0.08) var(--face-end, 47%),
    rgb(38 22 11 / 0.62) var(--text-start, 58%),
    rgb(38 22 11 / 0.8)
  );
}
nav {
  display: flex;
  justify-content: flex-end;
  margin-left: auto;
  flex-wrap: wrap;
  gap: 0.25rem clamp(0.7rem, 3vw, 2.25rem);
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
nav a {
  padding-block: 0.6rem;
  text-decoration: none;
}
nav a:hover {
  text-decoration: underline;
  text-underline-offset: 0.35em;
}
.hello {
  position: relative;
  z-index: 1;
  padding: 0 var(--gutter) clamp(2.5rem, 6svh, 4.5rem);
  text-align: center;
  text-shadow: 0 1px 14px rgb(38 22 11 / 0.55);
}
.role {
  margin: 0 0 0.9rem;
  font-size: 0.85rem;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}
h1 {
  margin: 0;
  font-size: clamp(3.9rem, 8vw, 8.5rem);
  line-height: 0.92;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
.intro {
  max-width: 46ch;
  margin: 1.4rem auto 1.9rem;
  font-size: clamp(1.05rem, 1.4vw, 1.3rem);
  text-wrap: balance;
}
.hero .button {
  color: var(--brown);
  background: var(--bronze-light);
  text-shadow: none;
}
.hero .button:hover {
  background: var(--cream);
}

section,
footer {
  padding-block: clamp(5rem, 10vw, 9rem);
}
h2 {
  margin: 0 0 clamp(2rem, 4vw, 3.25rem);
  font-size: clamp(2.8rem, 5.6vw, 4.9rem);
  line-height: 1;
  letter-spacing: -0.025em;
  text-wrap: balance;
}

.reel {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(1rem, 2vw, 1.75rem);
}

.tint {
  background: var(--tan);
}
.split {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  gap: 0 clamp(2rem, 6vw, 6rem);
}
dl {
  display: grid;
  gap: 2.25rem;
  margin: 0.5rem 0 0;
}
dt {
  font-family: var(--display);
  font-size: clamp(1.75rem, 2.5vw, 2.2rem);
  font-weight: 500;
  line-height: 1.2;
}
dd {
  max-width: 46ch;
  margin: 0.4rem 0 0;
}
.about p {
  max-width: 38ch;
  margin: 0.5rem 0 1.25rem;
  font-size: clamp(1.2rem, 1.8vw, 1.5rem);
}

footer {
  color: var(--bronze-light);
  background: var(--brown);
  text-align: center;
}
footer h2 {
  margin-bottom: 1.25rem;
  font-size: clamp(3.1rem, 7.8vw, 7rem);
}
footer p {
  max-width: 46ch;
  margin: 0 auto 2.25rem;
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
  color: var(--brown);
  background: var(--bronze-light);
  overflow-wrap: anywhere;
}
.email:hover {
  background: var(--cream);
}
ul {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.75rem;
  margin: 2.25rem 0 0;
  padding: 0;
  list-style: none;
}

/* Alternate cards sit lower, so the row feels less like a grid */
@media (min-width: 761px) {
  .reel > :nth-child(even) {
    margin-top: 4rem;
  }
}

/* Upright screens: zoom in so her face sits above the text */
@media (max-aspect-ratio: 1/1) {
  .hero {
    --face-end: 45%;
    --text-start: 55%;
  }
  .photo {
    object-position: 47% 100%;
    transform: scale(1.548);
    transform-origin: 50% 100%;
  }
}

@media (max-width: 760px) {
  .split {
    grid-template-columns: minmax(0, 1fr);
  }
  /* The menu takes two rows here, so its shade reaches further down */
  .hero {
    /* Short phones: enough height to keep the text off her face */
    min-height: max(45rem, min(100svh, 72rem));
    --menu-end: 16%;
    --menu-fade: 22%;
    --face-start: 29%;
  }
  .bar {
    position: absolute;
  }
  .bar.solid {
    color: var(--paper);
    background: none;
  }
  .bar .wrap {
    padding-block: 1rem 0.5rem;
  }
  .handle {
    font-size: 4.75rem;
  }
  nav {
    font-size: 0.74rem;
    letter-spacing: 0.08em;
  }
  /* Swipe through videos on phones */
  .reel {
    grid-template-columns: none;
    grid-auto-flow: column;
    grid-auto-columns: 68%;
    margin-inline: calc(var(--gutter) * -1);
    padding-inline: var(--gutter);
    padding-bottom: 1.25rem;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-padding-inline: var(--gutter);
  }
  .reel > * {
    scroll-snap-align: start;
  }
}
</style>

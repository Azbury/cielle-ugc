<script setup>
import { profile } from '../content'
</script>

<template>
  <section id="about" class="about">
    <!-- Ribbon strung across the page. Phones get their own curve so the clips still meet it. -->
    <svg class="ribbon" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path class="wide" d="M0 10Q30 110 62 50T100 0" />
      <path class="narrow" d="M0 20Q50 110 100 20" />
    </svg>

    <div class="wrap layout">
      <div class="prints">
        <figure v-for="(p, i) in profile.aboutPhotos" :key="p.src">
          <span class="clip"></span>
          <img :src="p.src" :alt="p.alt" />
          <figcaption aria-hidden="true">
            <template v-if="i === 0">{{ profile.handle }}</template>
            <svg v-else viewBox="0 0 24 24">
              <path
                d="M12 20.500C5 15.500 2.500 12 2.500 8.500a4.800 4.800 0 0 1 9.500-1.500 4.800 4.800 0 0 1 9.500 1.500c0 3.500-2.500 7-9.500 12Z"
              />
            </svg>
          </figcaption>
        </figure>
      </div>

      <div class="words">
        <h2>About me</h2>
        <p v-for="p in profile.about" :key="p">{{ p }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  position: relative;
  overflow: hidden;
  padding-block: 7.3rem clamp(4.5rem, 8vw, 7rem);
  background: var(--blush);
}
.ribbon {
  position: absolute;
  top: 3.5rem;
  left: 0;
  width: 100%;
  height: 5rem;
  overflow: visible;
}
.ribbon path {
  fill: none;
  stroke: var(--berry);
  stroke-width: 6;
  vector-effect: non-scaling-stroke;
}
.narrow {
  display: none;
}

.layout {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  gap: clamp(2rem, 4vw, 4rem);
}
.prints {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}
figure {
  --r: -4deg;
  position: relative;
  width: 56%;
  margin: 0;
  padding: 0.8rem 0.8rem 0;
  background: #fffaf9;
  box-shadow: 0 1.5rem 2.5rem -1rem rgb(94 16 38 / 0.4);
  transform: rotate(var(--r));
  transform-origin: 50% 0;
}
figure:nth-child(2) {
  --r: 5deg;
  width: 48%;
}
figure img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}
figcaption {
  display: grid;
  place-items: center;
  height: clamp(3rem, 5vw, 4.5rem);
  font-family: var(--script);
  font-size: clamp(1.7rem, 3vw, 2.6rem);
  line-height: 1;
}
figcaption svg {
  width: 1.9rem;
  fill: var(--berry);
}
.clip {
  position: absolute;
  z-index: 1;
  top: -1.5rem;
  left: 50%;
  width: 0.95rem;
  height: 3rem;
  border-radius: 0.25rem;
  background: linear-gradient(var(--berry-dark), var(--berry-dark)) 50% 45% / 100% 3px no-repeat
    #d98c99;
  box-shadow: 0 2px 4px rgb(94 16 38 / 0.3);
  transform: translateX(-50%);
}

.words {
  align-self: center;
  text-align: center;
}
h2 {
  margin: 0 0 1.25rem;
  font-family: var(--script);
  font-size: clamp(3.75rem, 7vw, 7rem);
  line-height: 1;
}
p {
  max-width: 46ch;
  margin: 0 auto 1.1em;
  color: var(--ink);
  font-family: 'Josefin Sans Variable', sans-serif;
  font-size: 1.2rem;
  font-weight: 360;
  line-height: 1.35;
  text-wrap: balance;
}
p:last-of-type {
  margin-bottom: 0;
}

/* On desktop the whole section fits under the header, so sizes follow the window's height too */
@media (min-width: 1001px) {
  .about {
    display: grid;
    min-height: calc(100svh - var(--bar));
    padding-block: 6.25rem 2rem;
  }
  .ribbon {
    top: 2.45rem;
  }
  .prints {
    align-self: start;
    justify-self: center;
    width: min(100%, (100svh - 17.5rem) / 0.73);
  }
  figcaption {
    height: min(4.5rem, 8svh);
  }
  h2 {
    margin-bottom: 0.2em;
    font-size: min(7vw, 12svh, 7rem);
  }
  p {
    font-size: clamp(1rem, min(1.55vw, 2.75svh), 1.9rem);
  }
}
/* Big monitors have room for larger prints than the other sections' width allows */
@media (min-width: 1500px) {
  .layout {
    max-width: min(90vw, 96rem);
  }
}
@media (max-width: 1000px) {
  .about {
    padding-top: 6.5rem;
  }
  .wide {
    display: none;
  }
  .narrow {
    display: inline;
  }
  .layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 3.5rem;
  }
  .prints {
    justify-self: center;
    width: min(100% + 1.5rem, 38rem);
    margin-inline: -0.75rem;
  }
}
@media (max-width: 760px) {
  figure {
    padding: 0.55rem 0.55rem 0;
  }
}
</style>

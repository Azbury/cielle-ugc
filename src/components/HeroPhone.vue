<script setup>
import { ref } from 'vue'
import { profile, slides } from '../content'
import RibbonBow from './RibbonBow.vue'

const photos = slides.filter((s) => s.src)
const many = photos.length > 1
const current = ref(0)
const next = () => (current.value = (current.value + 1) % photos.length)
</script>

<template>
  <!-- Her photos as a slideshow post on a phone, with her intro as the caption -->
  <div class="phone">
    <RibbonBow class="bow" />
    <div class="screen">
      <img
        v-for="(p, i) in photos"
        :key="i"
        :class="{ on: i === current }"
        :src="p.src"
        :alt="p.alt"
        :aria-hidden="i !== current"
        :style="{
          objectPosition: p.position,
          transformOrigin: p.position,
          transform: p.zoom && `scale(${p.zoom})`,
        }"
      />
      <div class="icons" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path
            d="M12 20.500C5 15.500 2.500 12 2.500 8.500a4.800 4.800 0 0 1 9.500-1.500 4.800 4.800 0 0 1 9.500 1.500c0 3.500-2.500 7-9.500 12Z"
          />
        </svg>
        <svg viewBox="0 0 24 24">
          <path
            d="M12 3.500c5.200 0 9.500 3.600 9.500 8s-4.300 8-9.500 8c-1 0-2-.1-2.900-.4L4.500 21l.9-3.900a7.400 7.400 0 0 1-2.900-5.600c0-4.400 4.300-8 9.500-8Z"
          />
        </svg>
        <svg viewBox="0 0 24 24">
          <path
            d="M13.500 4.500 22 12l-8.500 7.500V15C8 15 4.500 16.500 2 20c.5-6 4-10.500 11.500-11Z"
          />
        </svg>
      </div>
      <div class="caption">
        <strong>{{ profile.handle }}</strong>
        <p>{{ profile.intro }}</p>
        <div v-if="many" class="bars" aria-hidden="true">
          <!-- The bar filling up is the timer: when it ends, the next photo shows -->
          <span
            v-for="(p, i) in photos"
            :key="i"
            :class="{ done: i < current, now: i === current }"
            @animationend="next"
          ></span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.phone {
  position: relative;
  padding: 0.6rem;
  border-radius: 3rem;
  background: var(--charcoal);
  box-shadow: 0 2rem 4rem -1rem rgb(40 4 14 / 0.6);
}
.screen {
  position: relative;
  overflow: hidden;
  aspect-ratio: 9 / 17.5;
  border-radius: 2.45rem;
  color: #fff;
}
img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.5s;
}
img.on {
  opacity: 1;
}
/* Shade behind the caption */
.screen::after {
  content: '';
  position: absolute;
  inset: 55% 0 0;
  background: linear-gradient(transparent, rgb(40 8 18 / 0.85) 75%);
}
.icons {
  position: absolute;
  z-index: 1;
  right: 0.9rem;
  bottom: 9.5rem;
  display: grid;
  gap: 1.1rem;
}
.icons svg {
  width: 1.9rem;
  fill: #fff;
  filter: drop-shadow(0 1px 3px rgb(40 8 18 / 0.6));
}
.icons svg:first-child {
  fill: #ff4d74;
}
.caption {
  position: absolute;
  z-index: 1;
  inset: auto 1.25rem 1.25rem;
}
.caption strong {
  font-family: var(--script);
  font-size: 1.9rem;
  font-weight: 400;
  line-height: 1.2;
}
.caption p {
  margin: 0.2rem 0 0;
  font-size: 0.95rem;
  line-height: 1.4;
}
.bars {
  display: flex;
  margin-top: 0.9rem;
  gap: 4px;
}
.bars span {
  flex: 1;
  overflow: hidden;
  height: 3px;
  border-radius: 3px;
  background: rgb(255 255 255 / 0.35);
}
.bars span::after {
  content: '';
  display: block;
  height: 100%;
  background: #fff;
  transform: scaleX(0);
  transform-origin: 0 0;
}
.bars .done::after,
.bars .now::after {
  transform: none;
}
.bars .now::after {
  animation: fill 4s linear;
}
@keyframes fill {
  from {
    transform: scaleX(0);
  }
}
.bow {
  --bow: var(--pink);
  --bow-under: #d98c99;
  --bow-shine: #fff;
  position: absolute;
  z-index: 3;
  top: -3%;
  pointer-events: none;
  right: -19%;
  width: 52%;
  transform: rotate(12deg);
  filter: drop-shadow(0 0.5rem 0.6rem rgb(40 4 14 / 0.35));
}
</style>

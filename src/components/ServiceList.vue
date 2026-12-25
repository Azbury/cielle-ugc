<script setup>
import { services, servicesNote } from '../content'
import RingLight from './RingLight.vue'
import { vInView } from '../directives/inView.js'
</script>

<template>
  <section id="services" class="services">
    <div class="wrap">
      <div>
        <h2>What I can film for you</h2>
        <p class="note">{{ servicesNote }}</p>

        <ul>
          <li v-for="s in services" :key="s.name">
            <!-- Drawn in the same flat style as the hero's gift box -->
            <svg v-in-view:stagger viewBox="0 0 80 64" aria-hidden="true">
              <!-- Each drawing pops in on its turn, then does its own little action -->
              <g class="m-pop">
                <g style="--o: 0.35s">
                  <g v-if="s.icon === 'review'">
                    <g>
                      <path class="rose" d="M22 44h16L24 60Z" />
                      <rect class="pink" x="6" y="6" width="68" height="42" rx="10" />
                    </g>
                    <g v-for="n in 3" :key="n" :transform="`translate(${4 + n * 18} 27)`">
                      <path
                        class="hot m-pop"
                        :style="{ '--d': `${0.2 + n * 0.2}s` }"
                        d="M0-8 2.400-2.800 8-2.300 3.800 1.500 5 7 0 4.100-5 7-3.800 1.500-8-2.300-2.400-2.800Z"
                      />
                    </g>
                  </g>
                  <g v-else-if="s.icon === 'day'">
                    <path class="line m-steam" d="M32 4q-5 5 0 10" />
                    <path class="line m-steam" style="--d: 0.6s" d="M44 4q-5 5 0 10" />
                    <path class="ring" d="M56 27h5a8 8 0 0 1 0 16h-6" />
                    <path class="pink" d="M18 20h40v20a14 14 0 0 1-14 14H32a14 14 0 0 1-14-14Z" />
                    <path
                      class="hot m-pop"
                      style="--d: 0.4s"
                      d="M38 45c-6-4-9-7-9-11a4.500 4.500 0 0 1 9-1.500A4.500 4.500 0 0 1 47 34c0 4-3 7-9 11Z"
                    />
                    <rect class="rose" x="10" y="56" width="56" height="5" rx="2.500" />
                  </g>
                  <g v-else-if="s.icon === 'unbox'">
                    <!-- Hidden behind the box until the lid lifts -->
                    <path
                      class="hot m-peek"
                      d="M40 48c-7-5-10-8-10-12a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 12Z"
                    />
                    <path class="pink" d="M16 27h48v30a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4Z" />
                    <path class="hot" d="M35 27h10v34H35Z" />
                    <g class="m-lid">
                      <path
                        class="hot"
                        d="M39 14C32 0 16 0 18 9c1 6 13 7 21 5ZM41 14C48 0 64 0 62 9c-1 6-13 7-21 5Z"
                      />
                      <rect class="rose" x="12" y="14" width="56" height="13" rx="3" />
                      <path class="hot" d="M35 14h10v13H35Z" />
                    </g>
                  </g>
                  <g v-else-if="s.icon === 'closeup'" class="m-search">
                    <path class="handle" d="M48 43 62 57" />
                    <circle class="rose" cx="35" cy="28" r="25" />
                    <circle class="pink" cx="35" cy="28" r="18" />
                    <path
                      class="hot m-twinkle"
                      d="M35 14c1.500 10 4 12.500 14 14-10 1.500-12.500 4-14 14-1.500-10-4-12.500-14-14 10-1.500 12.500-4 14-14Z"
                    />
                  </g>
                  <g v-else-if="s.icon === 'talk'">
                    <path class="ring" d="M24 27v5a16 16 0 0 0 32 0v-5M40 48v10M29 60h22" />
                    <rect class="pink" x="30" y="2" width="20" height="40" rx="10" />
                    <path class="rose" d="M30 12a10 10 0 0 1 20 0v8H30Z" />
                    <path class="line m-sound" d="M14 20v14" />
                    <path class="line m-sound" style="--d: 0.25s" d="M6 24v6" />
                    <path class="line m-sound" d="M66 20v14" />
                    <path class="line m-sound" style="--d: 0.25s" d="M74 24v6" />
                  </g>
                  <g v-else-if="s.icon === 'use'">
                    <path
                      class="rose m-press"
                      style="--d: 0.3s"
                      d="M36 14V9H24q-3 0-3-3t3-3h16q5 0 5 5v12h-9Z"
                    />
                    <path class="rose" d="M31 14h19v7H31Z" />
                    <rect class="pink" x="24" y="21" width="33" height="41" rx="7" />
                    <path class="rose" d="M24 33h33v18H24Z" />
                    <path class="line" d="M32 39h17M35 45h11" />
                    <path
                      class="hot m-drip"
                      style="--d: 0.6s"
                      d="M16 17c4 6 6 8 6 11a6 6 0 0 1-12 0c0-3 2-5 6-11Z"
                    />
                  </g>
                  <g v-else-if="s.icon === 'compare'">
                    <path class="rose" d="M38 6v52H15a7 7 0 0 1-7-7V13a7 7 0 0 1 7-7Z" />
                    <circle class="pink" cx="23" cy="32" r="8" />
                    <path
                      class="pink m-grow-x"
                      style="--d: 0.3s"
                      d="M42 6v52h23a7 7 0 0 0 7-7V13a7 7 0 0 0-7-7Z"
                    />
                    <path
                      class="hot m-pop"
                      style="--d: 0.9s"
                      d="M57 19c1.500 9 4 11.500 13 13-9 1.500-11.500 4-13 13-1.500-9-4-11.500-13-13 9-1.500 11.500-4 13-13Z"
                    />
                  </g>
                  <g v-else>
                    <g class="m-tilt">
                      <path class="rose" d="M27 16l5-10h16l5 10Z" />
                      <rect class="pink" x="6" y="14" width="68" height="46" rx="9" />
                      <path class="rose" d="M6 25h68v24H6Z" />
                      <circle class="dark" cx="40" cy="37" r="17" />
                      <circle class="pink" cx="40" cy="37" r="10" />
                      <circle class="hot" cx="65" cy="20" r="3" />
                    </g>
                    <!-- Only seen while the flash goes off -->
                    <path
                      class="hot m-flash"
                      style="--d: 1s"
                      opacity="0"
                      d="M66-6c1.500 10 4 12.500 14 14-10 1.500-12.500 4-14 14-1.500-10-4-12.500-14-14 10-1.500 12.500-4 14-14Z"
                    />
                  </g>
                </g>
              </g>
            </svg>
            {{ s.name }}
          </li>
        </ul>
      </div>
      <RingLight class="art" />
    </div>
  </section>
</template>

<style scoped>
.services {
  padding-block: clamp(3.5rem, 6vw, 5rem);
  color: var(--paper);
  background: var(--berry);
}
.wrap {
  display: grid;
  gap: 3rem;
}
h2 {
  margin: 0;
  font-family: var(--script);
  font-size: clamp(3rem, 7vw, 4.5rem);
  line-height: 1.1;
}
.note {
  margin: 0.6rem 0 0;
  color: var(--pink);
  font-size: 1.15rem;
}
ul {
  display: grid;
  gap: 1rem;
  margin: 2rem 0 0;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  font-family: 'Josefin Sans Variable', sans-serif;
  font-size: 1.6rem;
  line-height: 1.1;
}
li svg {
  flex: none;
  width: 3.5rem;
  overflow: visible;
}
.art {
  width: min(75%, 19rem);
  margin-inline: auto;
}

.pink {
  fill: var(--pink);
}
.rose {
  fill: #d98c99;
}
.hot {
  fill: #ff4d74;
}
.dark {
  fill: #4d0a1d;
}
.line,
.ring,
.handle {
  fill: none;
  stroke: var(--pink);
  stroke-width: 2.5;
  stroke-linecap: round;
}
.ring {
  stroke: #d98c99;
  stroke-width: 4;
}
.handle {
  stroke-width: 8;
}

@media (min-width: 761px) {
  .wrap {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
    align-items: center;
  }
  .art {
    width: min(100%, 24rem);
  }
}
/* On desktop everything fits under the header, like the About section */
@media (min-width: 1001px) {
  .services {
    display: grid;
    min-height: calc(100svh - var(--bar));
    padding-block: 1.5rem;
  }
  h2 {
    font-size: min(4.6vw, 9svh, 5.5rem);
  }
  ul {
    gap: min(1.4svh, 1rem);
    margin-top: 3svh;
  }
  li {
    gap: 1.5rem;
    font-size: clamp(1.35rem, 3.5svh, 2.25rem);
  }
  li svg {
    width: clamp(2.9rem, 7.2svh, 5rem);
  }
  .art {
    width: min(100%, 62svh, 36rem);
  }
}
@media (min-width: 1500px) {
  .wrap {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
    max-width: min(92vw, 90rem);
  }
  h2 {
    font-size: min(4.2vw, 9svh, 4.5rem);
  }
}
</style>

<script setup>
import { vInView } from '../directives/inView.js'
</script>

<template>
  <!-- A phone on a ring light, filming a product. The light switches on when it scrolls into view. -->
  <svg v-in-view viewBox="0 0 400 500" aria-hidden="true">
    <defs>
      <radialGradient id="ring-glow">
        <stop offset="0.45" stop-color="#ffb9c6" stop-opacity="0.55" />
        <stop offset="1" stop-color="#ffb9c6" stop-opacity="0" />
      </radialGradient>
    </defs>
    <circle
      class="m-fade"
      style="--d: 0.5s; --t: 0.9s"
      cx="200"
      cy="178"
      r="215"
      fill="url(#ring-glow)"
    />

    <ellipse cx="200" cy="484" rx="120" ry="9" fill="#5c0c22" />
    <path d="M200 380 118 480M200 380l82 100M200 330v150" stroke="#4d0a1d" stroke-width="11" />
    <rect x="186" y="318" width="28" height="68" rx="8" fill="#d98c99" />

    <circle cx="200" cy="178" r="142" fill="none" stroke="#d98c99" stroke-width="42" />
    <circle
      class="m-fade"
      style="--d: 0.5s; --t: 0.5s"
      cx="200"
      cy="178"
      r="142"
      fill="none"
      stroke="#fffaf9"
      stroke-width="28"
    />

    <rect x="146" y="76" width="108" height="204" rx="19" fill="#2b2628" />
    <rect x="153" y="83" width="94" height="190" rx="13" fill="#f5d0d1" />
    <path d="M153 226h94v34a13 13 0 0 1-13 13h-68a13 13 0 0 1-13-13Z" fill="#d98c99" />
    <!-- The product on screen -->
    <path d="M196 141v-9h-13q-4 0-4-4t4-4h19q6 0 6 6v11ZM189 141h22v11h-22Z" fill="#9c1a3c" />
    <rect x="176" y="152" width="48" height="82" rx="10" fill="#fffaf9" />
    <path d="M176 174h48v36h-48Z" fill="#ff4d74" />
    <path d="M187 187h26M191 197h18" stroke="#fffaf9" stroke-width="3.5" />
    <circle class="m-twinkle" cx="168" cy="99" r="5" fill="#ff4d74" />
    <path d="M179 99h20" stroke="#9c1a3c" stroke-width="4" />
    <circle cx="200" cy="256" r="9" fill="#fffaf9" />
  </svg>
</template>

<style scoped>
svg {
  display: block;
  overflow: visible;
  stroke-linecap: round;
}
</style>

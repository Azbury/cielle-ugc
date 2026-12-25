<template>
  <!-- Satin bow, after the red ribbon in her hair -->
  <svg viewBox="0 0 200 270" aria-hidden="true">
    <path class="under" d="M94 74C84 128 62 176 30 236l27-7 13 25c22-54 38-112 40-178Z" />
    <path class="satin" d="M98 74c8 50 28 94 62 138l-28 2-7 27C98 194 84 136 86 76Z" />
    <path class="satin" d="M98 68C76 22 22 4 11 30 1 56 18 100 40 104c22 3 44-16 58-36Z" />
    <path class="satin" d="M102 68c22-46 76-64 87-38 10 26-7 70-29 74-22 3-44-16-58-36Z" />
    <path class="under" d="M96 68C76 44 46 32 32 42c-10 9 0 34 14 38 16 4 36-4 50-12Z" />
    <path class="under" d="M104 68c20-24 50-36 64-26 10 9 0 34-14 38-16 4-36-4-50-12Z" />
    <path
      class="shine"
      d="M22 34c12-12 38 0 56 18M178 34c-12-12-38 0-56 18M96 92c6 42 20 80 40 110"
    />
    <rect class="satin" x="84" y="52" width="32" height="34" rx="11" />
    <path class="shine" d="M93 60c-2 6-2 12 0 18" />
  </svg>
</template>

<style scoped>
.satin {
  fill: var(--bow);
}
.under {
  fill: var(--bow-under);
}
.shine {
  fill: none;
  stroke: var(--bow-shine);
  stroke-width: 2.5;
  stroke-linecap: round;
}
</style>

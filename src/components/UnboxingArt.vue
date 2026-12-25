<template>
  <!-- A gift box opens, what she films floats out, then it all goes back in.
       Shapes are drawn closed; the CSS below moves them to their open spots. -->
  <svg viewBox="0 0 400 480" aria-hidden="true">
    <ellipse class="shade" cx="200" cy="456" rx="135" ry="10" />
    <path class="inside" d="M92 298h216v24H92Z" />

    <g class="item heart">
      <g class="bob">
        <path
          class="hot"
          d="M200 392c-22-15-32-26-32-39a16 16 0 0 1 32-6 16 16 0 0 1 32 6c0 13-10 24-32 39Z"
        />
      </g>
    </g>

    <g class="item bottle">
      <g class="bob slow">
        <path class="rose" d="M131 324h18v-6q0-6-9-6t-9 6ZM126 324h28v20h-28Z" />
        <rect class="paper" x="112" y="344" width="56" height="92" rx="12" />
        <rect class="pink" x="112" y="370" width="56" height="42" />
        <path class="line" d="M124 384h32M130 396h20" />
      </g>
    </g>

    <g class="item camera">
      <g class="bob">
        <path class="rose" d="M180 344l7-13h26l7 13Z" />
        <rect class="paper" x="150" y="342" width="100" height="68" rx="13" />
        <path class="pink" d="M150 360h100v34H150Z" />
        <circle class="dark" cx="200" cy="377" r="24" />
        <circle class="rose" cx="200" cy="377" r="15" />
        <circle class="paper" cx="194" cy="371" r="4.500" />
        <circle class="hot rec" cx="236" cy="352" r="4.500" />
      </g>
    </g>

    <g class="item lipstick">
      <g class="bob slow">
        <path class="hot" d="M249 366v-32q0-8 22-16v48Z" />
        <rect class="pink" x="245" y="362" width="30" height="24" />
        <rect class="paper" x="240" y="384" width="40" height="52" rx="5" />
        <path class="line" d="M240 396h40" />
      </g>
    </g>

    <g class="box">
      <path class="pink" d="M92 312h216v132q0 8-8 8H100q-8 0-8-8Z" />
      <path class="fold" d="M92 312h216v12H92Z" />
      <path class="paper" d="M184 312h32v140h-32Z" />
    </g>

    <g class="lid">
      <rect class="pink" x="80" y="276" width="240" height="40" rx="6" />
      <path class="paper" d="M184 276h32v40h-32Z" />
      <path class="paper" d="M198 270c-14-30-50-40-58-24-6 14 6 34 24 34 14 0 26-4 34-10Z" />
      <path class="paper" d="M202 270c14-30 50-40 58-24 6 14-6 34-24 34-14 0-26-4-34-10Z" />
      <path class="rose" d="M194 266c-12-14-32-20-38-14-4 6 2 18 12 19 10 1 20-1 26-5Z" />
      <path class="rose" d="M206 266c12-14 32-20 38-14 4 6-2 18-12 19-10 1-20-1-26-5Z" />
      <rect class="paper" x="189" y="258" width="22" height="22" rx="7" />
    </g>

    <g class="paper">
      <path
        class="star"
        d="M52 176c2 12 4 14 16 16-12 2-14 4-16 16-2-12-4-14-16-16 12-2 14-4 16-16Z"
      />
      <path
        class="star b"
        d="M352 128c2 14 5 17 19 19-14 2-17 5-19 19-2-14-5-17-19-19 14-2 17-5 19-19Z"
      />
      <path
        class="star c"
        d="M344 262c1 8 3 10 11 11-8 1-10 3-11 11-1-8-3-10-11-11 8-1 10-3 11-11Z"
      />
    </g>
  </svg>
</template>

<style scoped>
svg {
  display: block;
  overflow: visible;
}
.paper {
  fill: var(--paper);
}
.pink {
  fill: var(--pink);
}
.rose {
  fill: #d98c99;
}
.fold {
  fill: #e6adb4;
}
.hot {
  fill: #ff4d74;
}
.dark,
.inside {
  fill: #4d0a1d;
}
.shade {
  fill: rgb(60 6 22 / 0.4);
}
.line {
  fill: none;
  stroke: var(--berry);
  stroke-width: 2.5;
  stroke-linecap: round;
}

/* Resting positions are the open box, so it still looks right with motion off */
.item,
.lid,
.box,
.bob,
.star,
.rec {
  transform-box: fill-box;
  transform-origin: center;
}
.item {
  transform: translate(var(--x), var(--y)) rotate(var(--r));
  animation: rise 9s var(--wait) both infinite;
}
.camera {
  --x: 0px;
  --y: -232px;
  --r: -4deg;
  --wait: 0s;
}
.bottle {
  --x: -34px;
  --y: -170px;
  --r: -13deg;
  --wait: 0.12s;
}
.lipstick {
  --x: 36px;
  --y: -168px;
  --r: 14deg;
  --wait: 0.24s;
}
.heart {
  --x: 0px;
  --y: -132px;
  --r: 0deg;
  --wait: 0.32s;
}
.lid {
  transform: translateY(-244px) rotate(-7deg);
  animation: lid 9s both infinite;
}
.box {
  transform-origin: 50% 100%;
  animation: box 9s both infinite;
}
.bob {
  animation: bob 2.2s ease-in-out infinite alternate;
}
.slow {
  animation-duration: 2.8s;
}
.star {
  animation: twinkle 2.6s ease-in-out infinite alternate;
}
.star.b {
  animation-delay: -1s;
}
.star.c {
  animation-delay: -1.9s;
}
.rec {
  animation: blink 1.2s steps(2, jump-none) infinite;
}

@keyframes rise {
  0%,
  15% {
    transform: none;
    animation-timing-function: cubic-bezier(0.2, 1.3, 0.4, 1);
  }
  30%,
  78% {
    transform: translate(var(--x), var(--y)) rotate(var(--r));
    animation-timing-function: cubic-bezier(0.6, 0, 0.8, 0.4);
  }
  87%,
  100% {
    transform: none;
  }
}
@keyframes lid {
  0%,
  4% {
    transform: none;
  }
  6% {
    transform: rotate(-2.5deg);
  }
  8% {
    transform: rotate(2.5deg);
  }
  10% {
    transform: none;
    animation-timing-function: cubic-bezier(0.2, 1.2, 0.4, 1);
  }
  22%,
  88% {
    transform: translateY(-244px) rotate(-7deg);
    animation-timing-function: cubic-bezier(0.6, 0, 0.9, 0.5);
  }
  95%,
  100% {
    transform: none;
  }
}
/* A small squash as the lid pops off and again when it lands */
@keyframes box {
  0%,
  9%,
  15%,
  94%,
  99%,
  100% {
    transform: none;
  }
  11% {
    transform: scale(1.03, 0.95);
  }
  96% {
    transform: scale(1.02, 0.97);
  }
}
@keyframes bob {
  from {
    transform: translateY(-5px);
  }
  to {
    transform: translateY(5px);
  }
}
@keyframes twinkle {
  from {
    transform: scale(0.35);
    opacity: 0.4;
  }
}
@keyframes blink {
  to {
    opacity: 0.15;
  }
}
</style>

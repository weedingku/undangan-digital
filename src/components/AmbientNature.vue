<template>
  <div class="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
    <!-- Animated Butterflies -->
    <div
      v-for="(b, idx) in butterflies"
      :key="'b-' + idx"
      class="absolute animate-butterfly-fly"
      :style="{
        top: b.top,
        left: b.left,
        animationDelay: b.delay,
        animationDuration: b.duration,
      }"
    >
      <svg
        :width="b.size"
        :height="b.size"
        viewBox="0 0 32 32"
        fill="none"
        class="animate-wing-flap drop-shadow-xs"
      >
        <path
          d="M16 15 C11 6, 2 7, 4 15 C5 19, 11 19, 16 16 Z"
          fill="#C5A059"
          fill-opacity="0.75"
        />
        <path
          d="M16 15 C21 6, 30 7, 28 15 C27 19, 21 19, 16 16 Z"
          fill="#C5A059"
          fill-opacity="0.75"
        />
        <path
          d="M16 16 C12 19, 6 24, 9 27 C12 29, 15 24, 16 18 Z"
          fill="#1E4D3B"
          fill-opacity="0.6"
        />
        <path
          d="M16 16 C20 19, 26 24, 23 27 C20 29, 17 24, 16 18 Z"
          fill="#1E4D3B"
          fill-opacity="0.6"
        />
        <line x1="16" y1="11" x2="16" y2="23" stroke="#2C3E35" stroke-width="1.4" stroke-linecap="round" />
      </svg>
    </div>

    <!-- Small Floating Leaves -->
    <div
      v-for="(leaf, idx) in leaves"
      :key="'l-' + idx"
      class="absolute -top-6 animate-leaf-fall"
      :style="{
        left: leaf.left,
        animationDelay: leaf.delay,
        animationDuration: leaf.duration,
      }"
    >
      <svg :width="leaf.size" :height="leaf.size" viewBox="0 0 24 24" fill="none">
        <path
          d="M19 4 C11 4, 5 10, 5 19 C14 19, 19 13, 19 4 Z"
          :fill="leaf.color"
          fill-opacity="0.45"
        />
        <path d="M5 19 L15 9" :stroke="leaf.color" stroke-width="1" stroke-opacity="0.6" />
      </svg>
    </div>
  </div>
</template>

<script setup>
const butterflies = [
  { top: '22%', left: '8%', size: 26, delay: '0s', duration: '11s' },
  { top: '55%', left: '78%', size: 22, delay: '3.5s', duration: '13s' },
  { top: '75%', left: '15%', size: 24, delay: '6s', duration: '12s' },
]

const leaves = [
  { left: '12%', size: 16, color: '#1E4D3B', delay: '0s', duration: '14s' },
  { left: '32%', size: 14, color: '#C5A059', delay: '3s', duration: '16s' },
  { left: '54%', size: 15, color: '#1E4D3B', delay: '6s', duration: '13s' },
  { left: '74%', size: 13, color: '#C5A059', delay: '2s', duration: '15s' },
  { left: '88%', size: 16, color: '#1E4D3B', delay: '8s', duration: '17s' },
]
</script>

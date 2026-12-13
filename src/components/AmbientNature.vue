<template>
  <div class="pointer-events-none absolute inset-0 z-30 overflow-hidden" aria-hidden="true">
    <!-- Small Pink Flowers Floating -->
    <div
      v-for="(flower, idx) in flowers"
      :key="'f-' + idx"
      class="absolute animate-leaf-fall"
      :style="{
        top: flower.top,
        left: flower.left,
        animationDelay: flower.delay,
        animationDuration: flower.duration,
      }"
    >
      <svg
        :width="flower.size"
        :height="flower.size"
        viewBox="0 0 24 24"
        fill="none"
        class="drop-shadow-xs"
      >
        <circle cx="12" cy="7" r="4" fill="#F4A7B9" fill-opacity="0.85" />
        <circle cx="16.8" cy="10.5" r="4" fill="#F4A7B9" fill-opacity="0.85" />
        <circle cx="15" cy="16" r="4" fill="#E88D9F" fill-opacity="0.85" />
        <circle cx="9" cy="16" r="4" fill="#E88D9F" fill-opacity="0.85" />
        <circle cx="7.2" cy="10.5" r="4" fill="#F4A7B9" fill-opacity="0.85" />
        <circle cx="12" cy="12" r="2.5" fill="#F2D06B" />
      </svg>
    </div>

    <!-- Small Leaves Floating -->
    <div
      v-for="(leaf, idx) in leaves"
      :key="'l-' + idx"
      class="absolute animate-leaf-fall"
      :style="{
        top: leaf.top,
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
const flowers = [
  { top: '20%', left: '8%', size: 18, delay: '0s', duration: '11s' },
  { top: '42%', left: '72%', size: 15, delay: '2.5s', duration: '13s' },
  { top: '65%', left: '22%', size: 17, delay: '5s', duration: '12s' },
  { top: '78%', left: '64%', size: 14, delay: '1.5s', duration: '14s' },
  { top: '30%', left: '45%', size: 16, delay: '6.5s', duration: '12.5s' },
]

const leaves = [
  { top: '25%', left: '16%', size: 16, color: '#1E4D3B', delay: '1s', duration: '12s' },
  { top: '52%', left: '34%', size: 14, color: '#C5A059', delay: '3.5s', duration: '14s' },
  { top: '68%', left: '78%', size: 15, color: '#1E4D3B', delay: '5.5s', duration: '11s' },
  { top: '38%', left: '60%', size: 13, color: '#C5A059', delay: '2s', duration: '13s' },
  { top: '82%', left: '12%', size: 16, color: '#1E4D3B', delay: '7s', duration: '15s' },
]
</script>

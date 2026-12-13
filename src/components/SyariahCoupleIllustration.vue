<template>
  <div class="relative mx-auto flex items-center justify-center w-64 h-72 sm:w-72 sm:h-80 select-none">
    <!-- Soft glowing aura behind the arch -->
    <div
      class="absolute inset-4 rounded-t-full bg-gradient-to-b from-[#C5A059]/25 via-[#1E4D3B]/10 to-transparent blur-xl animate-pulse-soft"
    ></div>

    <!-- Decorative Islamic Mihrab Frame -->
    <div
      class="relative z-10 flex flex-col items-center justify-center w-full h-full rounded-t-full border-2 border-[#C5A059]/60 bg-gradient-to-b from-[#1E4D3B]/10 via-[#F9F7F2]/90 to-[#F9F7F2] px-6 pt-10 pb-6 shadow-md overflow-hidden"
    >
      <!-- Inner dashed arch -->
      <div
        class="pointer-events-none absolute inset-2 rounded-t-full border border-dashed border-[#C5A059]/50"
      ></div>

      <!-- Animated Islamic Emblem & Monogram -->
      <svg
        viewBox="0 0 200 210"
        class="relative z-10 w-44 h-44 sm:w-48 sm:h-48 animate-float-slow"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Ornamen Islami Walimatul Ursy Afi & Rizkah"
      >
        <!-- Hanging Crescent & Star -->
        <line x1="100" y1="6" x2="100" y2="28" stroke="#C5A059" stroke-width="1.5" />
        <path
          d="M104 28 C95 28 89 35 89 43 C89 51 95 58 104 58 C98 55 95 49 95 43 C95 37 98 31 104 28 Z"
          fill="#C5A059"
        />
        <circle cx="107" cy="40" r="2.2" fill="#1E4D3B" />

        <!-- Outer 8-Point Islamic Star (Rub el Hizb) -->
        <g class="animate-pulse-soft" style="transform-origin: 100px 118px">
          <rect
            x="58"
            y="76"
            width="84"
            height="84"
            rx="6"
            stroke="#C5A059"
            stroke-width="1.8"
            fill="#1E4D3B"
            fill-opacity="0.06"
          />
          <rect
            x="58"
            y="76"
            width="84"
            height="84"
            rx="6"
            transform="rotate(45 100 118)"
            stroke="#1E4D3B"
            stroke-width="1.5"
            stroke-opacity="0.45"
          />
        </g>

        <!-- Intertwined Rings -->
        <circle cx="85" cy="118" r="26" stroke="#C5A059" stroke-width="2.5" />
        <circle cx="115" cy="118" r="26" stroke="#1E4D3B" stroke-width="2.5" />

        <!-- Monogram Initials -->
        <text
          x="100"
          y="129"
          text-anchor="middle"
          fill="#1E4D3B"
          font-family="Cormorant Garamond, Georgia, serif"
          font-size="84"
          font-weight="700"
          letter-spacing="2"
        >
          R &amp; A
        </text>

        <!-- Bottom Botanical Accent -->
        <path d="M62 182 Q100 168 138 182" stroke="#C5A059" stroke-width="1.5" stroke-linecap="round" />
        <circle cx="100" cy="175" r="3" fill="#1E4D3B" />
      </svg>
    </div>
  </div>
</template>

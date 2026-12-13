<template>
  <Transition
    enter-active-class="transition duration-700 ease-out"
    leave-active-class="transition duration-700 ease-in"
    enter-from-class="opacity-0"
    leave-to-class="opacity-0 -translate-y-8"
  >
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F9F7F2] islamic-pattern-bg px-4 py-6 text-center overflow-y-auto"
    >
      <!-- Transparent Black Overlay -->
      <div class="fixed inset-0 bg-black/50 backdrop-blur-[2px] pointer-events-none" aria-hidden="true"></div>

      <!-- Cover Card -->
      <div class="relative z-10 flex flex-col items-center w-full max-w-md rounded-3xl bg-[#F9F7F2]/95 border border-[#C5A059]/40 px-6 py-8 shadow-2xl">
      <!-- Subtle top ornament -->
      <div data-aos="fade-down" class="mb-2 text-xs tracking-[0.28em] uppercase text-[#C5A059] font-semibold">
        Bismillahirrahmanirrahim
      </div>

      <h1 data-aos="fade-up" data-aos-delay="50" class="font-serif-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#1E4D3B] tracking-wide">
        Walimatul Ursy
      </h1>

      <p data-aos="fade-up" data-aos-delay="100" class="mt-2 font-serif-display italic text-2xl sm:text-3xl text-[#C5A059]">
        Rizkah &amp; Afi
      </p>

      <!-- Animated Syariah Couple Illustration -->
      <div data-aos="zoom-in" data-aos-delay="150" class="my-4">
        <SyariahCoupleIllustration />
      </div>

      <p data-aos="fade-up" data-aos-delay="200" class="text-sm text-[#4A5D53] max-w-md mx-auto leading-relaxed">
        Minggu, 17 Januari 2027
      </p>

      <p data-aos="fade-up" data-aos-delay="250" class="mt-2 text-xs text-[#6B7D73]">
        Tanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan kami.
      </p>

      <div data-aos="fade-up" data-aos-delay="270" class="mt-4 rounded-2xl border border-[#C5A059]/30 bg-white/80 px-5 py-3 shadow-xs">
        <p class="text-[11px] uppercase tracking-wider text-[#6B7D73]">
          Kepada Yth. Bapak/Ibu/Saudara/i
        </p>
        <p class="mt-1 font-serif-display text-xl font-semibold text-[#1E4D3B]">
          {{ guestName || 'Tamu Undangan' }}
        </p>
      </div>

      <button
        type="button"
        data-aos="fade-up"
        data-aos-delay="300"
        @click="$emit('open')"
        class="mt-6 inline-flex items-center gap-2.5 rounded-full bg-[#1E4D3B] px-7 py-3.5 text-sm font-medium text-white shadow-lg shadow-[#1E4D3B]/25 transition-all duration-300 hover:bg-[#163A2C] hover:scale-105 active:scale-95 cursor-pointer"
      >
        <MailOpen class="w-4 h-4 text-[#E6D5B8]" />
        <span>Buka Undangan</span>
      </button>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { MailOpen } from 'lucide-vue-next'
import SyariahCoupleIllustration from './SyariahCoupleIllustration.vue'

defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  guestName: {
    type: String,
    default: '',
  },
})

defineEmits(['open'])
</script>

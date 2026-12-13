<template>
  <div class="min-h-screen bg-[#F9F7F2] text-[#2C3E35] islamic-pattern-bg relative">
    <!-- Initial Page Loading Overlay -->
    <Transition
      leave-active-class="transition duration-500 ease-in"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isLoading"
        class="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F9F7F2] islamic-pattern-bg px-6 text-center"
      >
        <div class="relative flex items-center justify-center w-16 h-16">
          <div class="absolute inset-0 rounded-full border-2 border-[#C5A059]/30"></div>
          <div class="absolute inset-0 rounded-full border-2 border-t-[#1E4D3B] border-r-transparent border-b-transparent border-l-transparent animate-spin"></div>
          <span class="font-serif-display text-lg font-bold text-[#1E4D3B]">A&amp;R</span>
        </div>
        <p class="mt-4 text-xs uppercase tracking-[0.25em] text-[#C5A059] font-semibold animate-pulse">
          Bismillahirrahmanirrahim
        </p>
        <p class="mt-1 text-xs text-[#6B7D73]">
          Memuat Undangan...
        </p>
      </div>
    </Transition>

    <!-- Cover Modal -->
    <CoverModal v-if="!isLoading" :is-open="isCoverOpen" :guest-name="guestName" @open="openInvitation" />

    <!-- Floating Small Start/Stop Backsound Button -->
    <button
      v-if="!isCoverOpen"
      type="button"
      @click="toggleAudio"
      :aria-label="isPlaying ? 'Hentikan Backsound' : 'Putar Backsound'"
      :title="isPlaying ? 'Hentikan Backsound' : 'Putar Backsound'"
      class="fixed bottom-20 right-4 z-40 flex items-center justify-center w-10 h-10 rounded-full bg-[#1E4D3B] text-[#E6D5B8] shadow-lg shadow-[#1E4D3B]/30 border border-[#C5A059]/40 transition hover:scale-110 active:scale-95 cursor-pointer"
    >
      <Volume2 v-if="isPlaying" class="w-4 h-4 animate-pulse" />
      <VolumeX v-else class="w-4 h-4" />
    </button>

    <!-- Bottom Navigation Bar -->
    <nav
      v-if="!isCoverOpen"
      aria-label="Navigasi Undangan"
      class="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white/90 backdrop-blur-md border border-[#C5A059]/30 shadow-lg shadow-[#1E4D3B]/10 px-2 py-1.5"
    >
      <ul class="grid grid-cols-4 gap-1">
        <li>
          <a
            href="#home"
            class="flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl text-[#4A5D53] hover:text-[#1E4D3B] hover:bg-[#1E4D3B]/5 transition"
          >
            <Home class="w-4 h-4" />
            <span class="text-[11px] font-medium">Home</span>
          </a>
        </li>
        <li>
          <a
            href="#mempelai"
            class="flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl text-[#4A5D53] hover:text-[#1E4D3B] hover:bg-[#1E4D3B]/5 transition"
          >
            <Heart class="w-4 h-4" />
            <span class="text-[11px] font-medium">Mempelai</span>
          </a>
        </li>
        <li>
          <a
            href="#tanggal"
            class="flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl text-[#4A5D53] hover:text-[#1E4D3B] hover:bg-[#1E4D3B]/5 transition"
          >
            <CalendarHeart class="w-4 h-4" />
            <span class="text-[11px] font-medium">Tanggal</span>
          </a>
        </li>
        <li>
          <a
            href="#ucapan"
            class="flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl text-[#4A5D53] hover:text-[#1E4D3B] hover:bg-[#1E4D3B]/5 transition"
          >
            <MessageCircleHeart class="w-4 h-4" />
            <span class="text-[11px] font-medium">Ucapan</span>
          </a>
        </li>
      </ul>
    </nav>

    <!-- Main Invitation Content -->
    <main v-if="!isCoverOpen" class="pb-24">
      <!-- Hero Section (1 Full Page) -->
      <section id="home" class="min-h-screen flex flex-col items-center justify-center py-12 px-5 text-center max-w-3xl mx-auto">
        <p data-aos="fade-down" class="text-xs tracking-[0.28em] uppercase text-[#C5A059] font-semibold">
          Walimatul Ursy
        </p>
        <h1
          data-aos="fade-up"
          data-aos-delay="100"
          class="mt-2 font-serif-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#1E4D3B]"
        >
          Afi &amp; Rizkah
        </h1>
        <p data-aos="fade-up" data-aos-delay="150" class="mt-2 text-sm text-[#4A5D53]">
          Minggu, 17 Januari 2027
        </p>

        <div data-aos="zoom-in" data-aos-delay="200" class="mt-5">
          <SyariahCoupleIllustration />
        </div>

        <!-- Countdown Timer -->
        <div data-aos="fade-up" data-aos-delay="250" class="mt-6 grid grid-cols-4 gap-2.5 sm:gap-4 w-full max-w-sm">
          <div
            v-for="unit in countdownUnits"
            :key="unit.label"
            class="rounded-2xl border border-[#C5A059]/30 bg-white/95 py-3 px-2 shadow-sm flex flex-col items-center justify-center"
          >
            <span class="text-xl sm:text-2xl font-bold text-[#1E4D3B] tabular-nums">
              {{ unit.value }}
            </span>
            <span class="mt-0.5 text-[10px] sm:text-[11px] font-medium tracking-widest uppercase text-[#6B7D73]">
              {{ unit.label }}
            </span>
          </div>
        </div>
        <!-- Scroll Down Indicator -->
        <a
          href="#mempelai"
          data-aos="fade-up"
          data-aos-delay="300"
          aria-label="Scroll ke bawah"
          class="mt-8 inline-flex flex-col items-center gap-1 text-[#6B7D73] hover:text-[#1E4D3B] transition"
        >
          <span class="text-[10px] uppercase tracking-[0.2em] font-medium">Scroll</span>
          <ChevronsDown class="w-5 h-5 text-[#C5A059] animate-bounce" />
        </a>
      </section>

      <!-- Mempelai Section -->
      <section id="mempelai" class="py-12 px-5 sm:px-8 max-w-3xl mx-auto text-center">
        <div
          data-aos="fade-up"
          class="rounded-3xl border border-[#C5A059]/30 bg-white/90 backdrop-blur-xs p-7 sm:p-10 shadow-sm"
        >
          <p data-aos="fade-down" class="text-xs uppercase tracking-[0.25em] text-[#C5A059] font-semibold">
            Assalamualaikum Warahmatullahi Wabarakatuh
          </p>
          <p data-aos="fade-up" data-aos-delay="50" class="mt-3 text-sm text-[#4A5D53] leading-relaxed max-w-xl mx-auto">
            Dengan memohon rahmat dan ridho Allah Subhanahu Wa Ta'ala, kami bermaksud menyelenggarakan pernikahan putra-putri kami:
          </p>

          <div class="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <!-- Groom -->
            <div data-aos="fade-right" data-aos-delay="100" class="space-y-2 flex flex-col items-center">
              <img
                src="https://weedingku.github.io/undangan/src/assets/images/cowo.png"
                alt="Nur Afianto"
                class="h-32 w-32 object-contain rounded-full border-2 border-[#C5A059]/40 bg-[#F9F7F2] p-2 shadow-sm animate-float-slow"
              />
              <h2 class="font-serif-display text-3xl font-semibold text-[#1E4D3B] pt-1">
                Nur Afianto
              </h2>
              <p class="text-xs uppercase tracking-widest text-[#C5A059] font-medium">
                Putra dari
              </p>
              <p class="text-sm text-[#4A5D53] leading-relaxed">
                Bapak Sutiman &amp; Ibu Mutik Anah
              </p>
            </div>

            <!-- Bride -->
            <div data-aos="fade-left" data-aos-delay="150" class="space-y-2 flex flex-col items-center">
              <img
                src="https://weedingku.github.io/undangan/src/assets/images/cewe.png"
                alt="Rizkah"
                class="h-32 w-32 object-contain rounded-full border-2 border-[#C5A059]/40 bg-[#F9F7F2] p-2 shadow-sm animate-float-slow"
                style="animation-delay: 0.8s"
              />
              <h2 class="font-serif-display text-3xl font-semibold text-[#1E4D3B] pt-1">
                Rizkah
              </h2>
              <p class="text-xs uppercase tracking-widest text-[#C5A059] font-medium">
                Putri dari
              </p>
              <p class="text-sm text-[#4A5D53] leading-relaxed">
                Bapak Sobari B Azhari &amp; Ibu Siti Aminah
              </p>
            </div>
          </div>
        </div>
        <!-- Scroll Down Indicator -->
        <a
          href="#mempelai"
          data-aos="fade-up"
          data-aos-delay="300"
          aria-label="Scroll ke bawah"
          class="mt-8 inline-flex flex-col items-center gap-1 text-[#6B7D73] hover:text-[#1E4D3B] transition"
        >
          <span class="text-[10px] uppercase tracking-[0.2em] font-medium">Scroll</span>
          <ChevronsDown class="w-5 h-5 text-[#C5A059] animate-bounce" />
        </a>
      </section>

      <!-- QS. Ar-Rum Ayat 21 -->
      <section class="py-10 px-5 sm:px-8 max-w-3xl mx-auto">
        <div
          data-aos="fade-up"
          class="rounded-3xl bg-[#1E4D3B] text-[#F9F7F2] p-7 sm:p-10 text-center shadow-lg shadow-[#1E4D3B]/15 relative overflow-hidden"
        >
          <p class="text-xs uppercase tracking-[0.22em] text-[#E6D5B8] font-semibold">
            Allah Subhanahu Wa Ta'ala berfirman
          </p>
          <blockquote class="mt-4 font-serif-display italic text-lg sm:text-xl leading-relaxed text-[#FDFBF7]">
            “Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.”
          </blockquote>
          <p class="mt-4 text-xs sm:text-sm font-semibold tracking-wider text-[#E6D5B8]">
            — QS. Ar-Rum Ayat 21 —
          </p>
        </div>
        <!-- Scroll Down Indicator -->
        <a
          href="#mempelai"
          data-aos="fade-up"
          data-aos-delay="300"
          aria-label="Scroll ke bawah"
          class="mt-8 inline-flex flex-col items-center gap-1 text-[#6B7D73] hover:text-[#1E4D3B] transition"
        >
          <span class="text-[10px] uppercase tracking-[0.2em] font-medium">Scroll</span>
          <ChevronsDown class="w-5 h-5 text-[#C5A059] animate-bounce" />
        </a>
      </section>

      <!-- Waktu & Tempat -->
      <section id="tanggal" class="py-12 px-5 sm:px-8 max-w-3xl mx-auto text-center">
        <div data-aos="fade-up">
          <div class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#1E4D3B]/10 text-[#1E4D3B] mb-4">
            <CalendarHeart class="w-6 h-6" />
          </div>
          <h2 class="font-serif-display text-3xl sm:text-4xl font-semibold text-[#1E4D3B]">
            Waktu &amp; Tempat
          </h2>
          <p class="mt-3 text-sm text-[#4A5D53] max-w-lg mx-auto leading-relaxed">
            Dengan memohon rahmat dan ridho Allah Subhanahu Wa Ta'ala, insyaAllah kami akan menyelenggarakan acara :
          </p>
        </div>

        <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <!-- Akad -->
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            class="rounded-3xl border border-[#C5A059]/30 bg-white p-6 shadow-sm"
          >
            <h3 class="font-serif-display text-2xl font-semibold text-[#1E4D3B]">Akad</h3>
            <div class="mt-3 space-y-1.5 text-sm text-[#4A5D53]">
              <p class="font-medium text-[#2C3E35]">Minggu, 17 Januari 2027</p>
              <p class="inline-flex items-center gap-1.5 justify-center text-xs text-[#6B7D73]">
                <Clock class="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Pukul 09.00 WIB sd Selesai</span>
              </p>
            </div>
          </div>

          <!-- Resepsi -->
          <div
            data-aos="fade-up"
            data-aos-delay="200"
            class="rounded-3xl border border-[#C5A059]/30 bg-white p-6 shadow-sm"
          >
            <h3 class="font-serif-display text-2xl font-semibold text-[#1E4D3B]">Resepsi</h3>
            <div class="mt-3 space-y-1.5 text-sm text-[#4A5D53]">
              <p class="font-medium text-[#2C3E35]">Minggu, 17 Januari 2027</p>
              <p class="inline-flex items-center gap-1.5 justify-center text-xs text-[#6B7D73]">
                <Clock class="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Pukul 11.00 WIB sd Selesai</span>
              </p>
            </div>
          </div>
        </div>

        <!-- Alamat & Google Map -->
        <div
          data-aos="fade-up"
          data-aos-delay="250"
          class="mt-6 rounded-3xl border border-[#C5A059]/30 bg-white p-6 shadow-sm"
        >
          <div class="flex items-center justify-center gap-2 text-[#1E4D3B] font-semibold text-sm">
            <MapPin class="w-4 h-4 text-[#C5A059]" />
            <span>Lokasi Acara</span>
          </div>
          <p class="mt-2 text-sm text-[#4A5D53] leading-relaxed max-w-xl mx-auto">
            Jl. Mampang Prapatan Raya, RT.02/RW.04, Kel. Tegal Parang, Kec. Mampang Prapatan, Kota Jakarta Selatan, DKI Jakarta 12790
          </p>

          <div class="mt-5 overflow-hidden rounded-2xl border border-[#C5A059]/20 aspect-video w-full">
            <iframe
              title="Lokasi Acara Walimatul Ursy Afi & Rizkah - Musholla Baiturrasyidin"
              class="w-full h-full border-0"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=-6.2515972,106.8353111&t=&z=17&ie=UTF8&iwloc=&output=embed"
            ></iframe>
          </div>

          <a
            href="https://www.google.com/maps/place/Musholla+Baiturrasyidin/@-6.2515972,106.8353111,17z/data=!3m1!4b1!4m6!3m5!1s0x2e69f3ceb3757fd5:0xd8839535f6b2d5ad!8m2!3d-6.2515972!4d106.8353111!16s%2Fg%2F1q628pfb3?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1E4D3B] px-6 py-2.5 text-xs font-medium text-white shadow-sm hover:bg-[#163A2C] transition"
          >
            <Navigation class="w-3.5 h-3.5 text-[#E6D5B8]" />
            <span>Buka di Google Maps</span>
          </a>
        </div>
        <!-- Scroll Down Indicator -->
        <a
          href="#mempelai"
          data-aos="fade-up"
          data-aos-delay="300"
          aria-label="Scroll ke bawah"
          class="mt-8 inline-flex flex-col items-center gap-1 text-[#6B7D73] hover:text-[#1E4D3B] transition"
        >
          <span class="text-[10px] uppercase tracking-[0.2em] font-medium">Scroll</span>
          <ChevronsDown class="w-5 h-5 text-[#C5A059] animate-bounce" />
        </a>
      </section>

      <!-- Love Gift & Ucapan Doa -->
      <WishesSection />

      <!-- Closing / Footer -->
      <footer class="pt-8 pb-12 px-5 text-center max-w-2xl mx-auto">
        <p data-aos="fade-up" class="text-sm text-[#4A5D53] leading-relaxed">
          Merupakan suatu kebahagiaan dan kehormatan bagi kami, apabila Bapak/Ibu/Saudara/i, berkenan hadir dan memberikan do'a restu kepada kedua mempelai.
        </p>
        <p data-aos="fade-up" data-aos-delay="100" class="mt-6 font-serif-display text-xl sm:text-2xl font-semibold text-[#1E4D3B]">
          Wassalamualaikum Warahmatullahi Wabarakatuh
        </p>
        <p data-aos="zoom-in" data-aos-delay="200" class="mt-3 font-arabic text-2xl sm:text-3xl text-[#C5A059]" dir="rtl">
          اَلْحَمْدُ للَّهِ رَبِّ الْعالَمِينَ
        </p>
        <p data-aos="fade-up" data-aos-delay="250" class="mt-6 text-xs text-[#9AA8A0]">
          Afi &amp; Rizkah • 17 Januari 2027
        </p>
      </footer>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import AOS from 'aos'
import { Volume2, VolumeX, CalendarHeart, Clock, MapPin, Navigation, Home, Heart, MessageCircleHeart, ChevronsDown } from 'lucide-vue-next'
import CoverModal from './components/CoverModal.vue'
import SyariahCoupleIllustration from './components/SyariahCoupleIllustration.vue'
import WishesSection from './components/WishesSection.vue'
import { useSyariahAudio } from './composables/useSyariahAudio'

const isLoading = ref(true)
const isCoverOpen = ref(true)
const guestName = ref('')
const { isPlaying, start: startAudio, toggle: toggleAudio } = useSyariahAudio()

// Countdown target: Minggu, 17 Januari 2027, 09:00 WIB
const targetDate = new Date('2027-01-17T09:00:00+07:00').getTime()
const timeLeft = ref({ days: 0, hours: 0, minutes: 0, seconds: 0 })
let countdownTimer = null

function updateCountdown() {
  const now = Date.now()
  const diff = Math.max(0, targetDate - now)
  timeLeft.value = {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

const countdownUnits = computed(() => [
  { label: 'Hari', value: String(timeLeft.value.days).padStart(2, '0') },
  { label: 'Jam', value: String(timeLeft.value.hours).padStart(2, '0') },
  { label: 'Menit', value: String(timeLeft.value.minutes).padStart(2, '0') },
  { label: 'Detik', value: String(timeLeft.value.seconds).padStart(2, '0') },
])

function openInvitation() {
  isCoverOpen.value = false
  startAudio()
  nextTick(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: false,
      mirror: true,
      offset: 80,
    })
    AOS.refreshHard()
  })
}

onMounted(() => {
  setTimeout(() => {
    isLoading.value = false
    nextTick(() => {
      AOS.refreshHard()
    })
  }, 1100)

  updateCountdown()
  countdownTimer = setInterval(updateCountdown, 1000)

  const search = window.location.search
  const toMatch = search.match(/[?&]to=([^]*)/)
  if (toMatch && toMatch[1]) {
    const decoded = decodeURIComponent(toMatch[1].replace(/\+/g, ' ')).trim()
    if (decoded) {
      guestName.value = decoded
    }
  }

  AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: false,
    mirror: true,
    offset: 80,
  })
})

onUnmounted(() => {
  if (countdownTimer) {
    clearInterval(countdownTimer)
  }
})
</script>

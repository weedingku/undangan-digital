<template>
  <section id="ucapan" class="min-h-screen snap-start flex flex-col justify-center py-16 px-5 sm:px-8 max-w-3xl mx-auto">
    <!-- Love Gift -->
    <div data-aos="fade-up" class="text-center mb-12">
      <div data-aos="zoom-in" class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#1E4D3B]/10 text-[#1E4D3B] mb-4">
        <Gift class="w-6 h-6" />
      </div>
      <h2 data-aos="fade-up" data-aos-delay="50" class="font-serif-display text-3xl sm:text-4xl font-semibold text-[#1E4D3B]">
        Love Gift
      </h2>
      <p data-aos="fade-up" data-aos-delay="100" class="mt-3 text-sm text-[#4A5D53] max-w-lg mx-auto leading-relaxed">
        Tanpa mengurangi rasa hormat, bagi anda yang ingin memberikan tanda kasih untuk kami, dapat melalui :
      </p>

      <!-- Daftar No Rekening -->
      <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
        <div
          v-for="(acc, idx) in bankAccounts"
          :key="acc.number"
          data-aos="fade-up"
          :data-aos-delay="150 + idx * 100"
          class="rounded-2xl border border-[#C5A059]/30 bg-white p-5 shadow-sm transition hover:shadow-md"
        >
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold uppercase tracking-wider text-[#C5A059]">
              {{ acc.bank }}
            </span>
            <CreditCard class="w-4 h-4 text-[#1E4D3B]/60" />
          </div>
          <p class="mt-3 font-mono text-lg font-semibold text-[#1E4D3B] tracking-wide">
            {{ acc.number }}
          </p>
          <p class="mt-1 text-xs text-[#6B7D73]">a.n. {{ acc.holder }}</p>
          <button
            type="button"
            @click="copyAccount(acc.number)"
            class="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#F9F7F2] px-3 py-1.5 text-xs font-medium text-[#1E4D3B] border border-[#1E4D3B]/20 hover:bg-[#1E4D3B] hover:text-white transition cursor-pointer"
          >
            <Check v-if="copiedNumber === acc.number" class="w-3.5 h-3.5" />
            <Copy v-else class="w-3.5 h-3.5" />
            <span>{{ copiedNumber === acc.number ? 'Tersalin!' : 'Salin No. Rekening' }}</span>
          </button>
        </div>
      </div>
      <!-- Alamat Pengiriman Kado / Gift -->
      <div
        data-aos="fade-up"
        data-aos-delay="350"
        class="mt-5 rounded-2xl border border-[#C5A059]/30 bg-white p-5 shadow-sm text-left"
      >
        <div class="flex items-center justify-between">
          <span class="text-xs font-semibold uppercase tracking-wider text-[#C5A059]">
            Alamat Pengiriman Kado / Gift
          </span>
          <MapPin class="w-4 h-4 text-[#1E4D3B]/60" />
        </div>
        <p class="mt-2.5 text-sm text-[#4A5D53] leading-relaxed">
          Jl. Mampang Prapatan XV No.12, RT.12/RW.5, Duren Tiga, Kec. Pancoran, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12760
        </p>
        <div class="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            @click="copyAccount(giftAddress)"
            class="inline-flex items-center gap-1.5 rounded-lg bg-[#F9F7F2] px-3 py-1.5 text-xs font-medium text-[#1E4D3B] border border-[#1E4D3B]/20 hover:bg-[#1E4D3B] hover:text-white transition cursor-pointer"
          >
            <Check v-if="copiedNumber === giftAddress" class="w-3.5 h-3.5" />
            <Copy v-else class="w-3.5 h-3.5" />
            <span>{{ copiedNumber === giftAddress ? 'Tersalin!' : 'Salin Alamat' }}</span>
          </button>
          <a
            href="https://maps.google.com/?q=-6.2519384655577595,106.83418214762719"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 rounded-lg bg-[#1E4D3B] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#163A2C] transition"
          >
            <Navigation class="w-3.5 h-3.5 text-[#E6D5B8]" />
            <span>Buka di Google Maps</span>
          </a>
        </div>
      </div>
    </div>

    <!-- Form Ucapan & Doa -->
    <div
      data-aos="fade-up"
      class="rounded-3xl border border-[#C5A059]/30 bg-white p-6 sm:p-8 shadow-sm"
    >
      <div class="text-center mb-6">
        <h3 class="font-serif-display text-2xl sm:text-3xl font-semibold text-[#1E4D3B]">
          Ucapan &amp; Doa
        </h3>
        <p class="mt-1 text-xs sm:text-sm text-[#6B7D73]">
          Kirimkan doa terbaik untuk kedua mempelai
        </p>
      </div>

      <form @submit.prevent="submitWish" class="space-y-4">
        <div>
          <label for="guest-name" class="block text-xs font-medium text-[#4A5D53] mb-1.5">
            Nama Lengkap
          </label>
          <input
            id="guest-name"
            v-model.trim="form.name"
            type="text"
            required
            placeholder="Contoh: Achmad Maulana"
            class="w-full rounded-xl border border-[#C5A059]/30 bg-[#F9F7F2]/60 px-4 py-2.5 text-sm text-[#2C3E35] placeholder:text-[#9AA8A0] focus:border-[#1E4D3B] focus:outline-none focus:ring-2 focus:ring-[#1E4D3B]/15"
          />
        </div>

        <div>
          <label for="guest-attendance" class="block text-xs font-medium text-[#4A5D53] mb-1.5">
            Konfirmasi Kehadiran
          </label>
          <select
            id="guest-attendance"
            v-model="form.attendance"
            class="w-full rounded-xl border border-[#C5A059]/30 bg-[#F9F7F2]/60 px-4 py-2.5 text-sm text-[#2C3E35] focus:border-[#1E4D3B] focus:outline-none focus:ring-2 focus:ring-[#1E4D3B]/15"
          >
            <option value="Hadir">InsyaAllah Hadir</option>
            <option value="Berhalangan">Mohon Maaf, Berhalangan</option>
          </select>
        </div>

        <div>
          <label for="guest-message" class="block text-xs font-medium text-[#4A5D53] mb-1.5">
            Ucapan &amp; Doa
          </label>
          <textarea
            id="guest-message"
            v-model.trim="form.message"
            rows="3"
            required
            placeholder="Barakallahu lakuma wa baraka 'alaikuma..."
            class="w-full rounded-xl border border-[#C5A059]/30 bg-[#F9F7F2]/60 px-4 py-2.5 text-sm text-[#2C3E35] placeholder:text-[#9AA8A0] focus:border-[#1E4D3B] focus:outline-none focus:ring-2 focus:ring-[#1E4D3B]/15"
          ></textarea>
        </div>

        <button
          type="submit"
          :disabled="isSubmitting"
          class="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E4D3B] px-5 py-3 text-sm font-medium text-white shadow-md shadow-[#1E4D3B]/20 transition hover:bg-[#163A2C] disabled:opacity-60 cursor-pointer"
        >
          <Send class="w-4 h-4" />
          <span>{{ isSubmitting ? 'Mengirim...' : 'Kirim Ucapan & Doa' }}</span>
        </button>

        <p v-if="statusMessage" class="text-center text-xs font-medium text-[#1E4D3B] pt-1">
          {{ statusMessage }}
        </p>
      </form>
    </div>

    <!-- List Ucapan & Doa -->
    <div data-aos="fade-up" class="mt-10">
      <div class="flex items-center justify-between mb-4">
        <h4 class="font-serif-display text-xl font-semibold text-[#1E4D3B]">
          Daftar Ucapan &amp; Doa ({{ wishes.length }})
        </h4>
        <span v-if="isLoading" class="text-xs text-[#6B7D73]">Memuat...</span>
      </div>

      <div class="space-y-3 max-h-96 overflow-y-auto pr-1">
        <div
          v-for="(item, idx) in wishes"
          :key="idx"
          data-aos="fade-up"
          :data-aos-delay="Math.min(idx * 50, 300)"
          class="rounded-2xl border border-[#C5A059]/20 bg-white p-4 shadow-xs"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="font-semibold text-sm text-[#1E4D3B]">{{ item.name }}</span>
            <span
              class="rounded-full px-2.5 py-0.5 text-[11px] font-medium"
              :class="
                item.attendance === 'Hadir'
                  ? 'bg-[#1E4D3B]/10 text-[#1E4D3B]'
                  : 'bg-[#C5A059]/15 text-[#8A6D32]'
              "
            >
              {{ item.attendance }}
            </span>
          </div>
          <p class="mt-2 text-sm text-[#4A5D53] leading-relaxed">
            {{ item.message }}
          </p>
          <p v-if="item.timestamp" class="mt-2 text-[11px] text-[#9AA8A0]">
            {{ item.timestamp }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Gift, CreditCard, Copy, Check, Send, MapPin, Navigation } from 'lucide-vue-next'

const GSCRIPT_URL = import.meta.env.VITE_GSCRIPT_URL || ''

const giftAddress =
  'Jl. Mampang Prapatan XV No.12, RT.12/RW.5, Duren Tiga, Kec. Pancoran, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12760'

const bankAccounts = [

{
    bank: 'Bank BCA',
    number: '5660600380',
    holder: 'Rizkah',
  },
]

const copiedNumber = ref('')
const isSubmitting = ref(false)
const isLoading = ref(false)
const statusMessage = ref('')

const form = ref({
  name: '',
  attendance: 'Hadir',
  message: '',
})

const wishes = ref([
  {
    name: 'Keluarga Besar',
    attendance: 'Hadir',
    message:
      'Barakallahu lakuma wa baraka alaikuma wa jamaa bainakuma fi khair. Semoga menjadi keluarga sakinah, mawaddah, warahmah.',
    timestamp: '17 Januari 2027',
  },
])

async function copyAccount(number) {
  try {
    await navigator.clipboard.writeText(number)
    copiedNumber.value = number
    setTimeout(() => {
      copiedNumber.value = ''
    }, 2000)
  } catch {
    // Fallback ignored
  }
}

async function fetchWishes() {
  if (!GSCRIPT_URL) return
  isLoading.value = true
  try {
    const res = await fetch(GSCRIPT_URL)
    const data = await res.json()
    if (Array.isArray(data.wishes)) {
      wishes.value = data.wishes
    }
  } catch {
    // Keep default list if offline or URL not yet deployed
  } finally {
    isLoading.value = false
  }
}

async function submitWish() {
  if (!form.value.name || !form.value.message) return
  isSubmitting.value = true
  statusMessage.value = ''

  const payload = {
    name: form.value.name,
    attendance: form.value.attendance,
    message: form.value.message,
    timestamp: new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }),
  }

  try {
    if (GSCRIPT_URL) {
      await fetch(GSCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
    }
    wishes.value.unshift(payload)
    form.value.name = ''
    form.value.message = ''
    statusMessage.value = 'Terima kasih! Ucapan & doa Anda telah tersimpan.'
  } catch {
    statusMessage.value = 'Gagal mengirim ucapan. Silakan coba lagi.'
  } finally {
    isSubmitting.value = false
  }
}

onMounted(() => {
  fetchWishes()
})
</script>

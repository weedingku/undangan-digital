<template>
  <canvas
    v-if="visible"
    ref="canvasRef"
    class="pointer-events-none fixed inset-0 z-50 w-full h-full"
    aria-hidden="true"
  ></canvas>
</template>

<script setup>
import { ref, watch, onUnmounted, nextTick } from 'vue'

const props = defineProps({
  active: {
    type: Boolean,
    default: false,
  },
  durationMs: {
    type: Number,
    default: 15000, // 15 seconds (within 10-30s)
  },
})

const canvasRef = ref(null)
const visible = ref(false)
let animId = null
let burstTimer = null
let stopTimer = null

const COLORS = ['#C5A059', '#E6D5B8', '#1E4D3B', '#F4A7B9', '#F2D06B', '#FFFFFF']

function startFireworks() {
  visible.value = true
  nextTick(() => {
    const canvas = canvasRef.value
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const particles = []
    let spawning = true

    function spawnBurst(x, y) {
      const count = 42
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25
        const speed = 2 + Math.random() * 5.5
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.012,
          size: 2 + Math.random() * 3,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        })
      }
    }

    // Initial celebratory bursts
    spawnBurst(canvas.width * 0.3, canvas.height * 0.35)
    spawnBurst(canvas.width * 0.7, canvas.height * 0.3)

    burstTimer = setInterval(() => {
      if (!spawning) return
      const x = canvas.width * (0.15 + Math.random() * 0.7)
      const y = canvas.height * (0.15 + Math.random() * 0.45)
      spawnBurst(x, y)
    }, 850)

    stopTimer = setTimeout(() => {
      spawning = false
      clearInterval(burstTimer)
    }, props.durationMs)

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.06 // gentle gravity
        p.vx *= 0.985
        p.alpha -= p.decay

        if (p.alpha <= 0) {
          particles.splice(i, 1)
          continue
        }

        ctx.save()
        ctx.globalAlpha = p.alpha
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      if (spawning || particles.length > 0) {
        animId = requestAnimationFrame(animate)
      } else {
        window.removeEventListener('resize', resize)
        visible.value = false
      }
    }

    animId = requestAnimationFrame(animate)
  })
}

watch(
  () => props.active,
  (val) => {
    if (val) {
      startFireworks()
    }
  }
)

onUnmounted(() => {
  if (animId) cancelAnimationFrame(animId)
  if (burstTimer) clearInterval(burstTimer)
  if (stopTimer) clearTimeout(stopTimer)
})
</script>

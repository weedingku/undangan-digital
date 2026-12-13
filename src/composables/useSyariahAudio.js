import { ref, onUnmounted } from 'vue'

const AUDIO_URL =
  'https://www.alameenlibrary.com/audio/anasheed/tahani%20al%20hob%20(wedding%20nasheed)%20%20muhammad%20al%20muqit.mp3'

/**
 * Composable for Syariah wedding nasheed background audio.
 */
export function useSyariahAudio() {
  const isPlaying = ref(false)
  let audio = null
  let wasPlayingBeforeHide = false

  function handleVisibilityChange() {
    if (!audio) return
    if (document.hidden) {
      wasPlayingBeforeHide = isPlaying.value
      if (isPlaying.value) {
        stop()
      }
    } else if (wasPlayingBeforeHide) {
      start()
    }
  }

  function initAudio() {
    if (!audio) {
      audio = new Audio(AUDIO_URL)
      audio.loop = true
      audio.volume = 0.6
      audio.addEventListener('ended', () => {
        isPlaying.value = false
      })
      document.addEventListener('visibilitychange', handleVisibilityChange)
    }
  }

  function start() {
    initAudio()
    if (isPlaying.value) return

    audio
      .play()
      .then(() => {
        isPlaying.value = true
      })
      .catch(() => {
        isPlaying.value = false
      })
  }

  function stop() {
    if (!audio) return
    audio.pause()
    isPlaying.value = false
  }

  function toggle() {
    if (isPlaying.value) {
      stop()
    } else {
      start()
    }
  }

  onUnmounted(() => {
    document.removeEventListener('visibilitychange', handleVisibilityChange)
    if (audio) {
      audio.pause()
      audio = null
    }
  })

  return {
    isPlaying,
    start,
    stop,
    toggle,
  }
}

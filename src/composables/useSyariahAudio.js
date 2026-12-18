import { ref, onUnmounted } from 'vue'
import song1 from '../assets/song1.mp3'
import song2 from '../assets/song2.mp3'
import song3 from '../assets/song3.mp3'

const PLAYLIST = [song1, song2, song3]

/**
 * Composable for Syariah wedding nasheed background audio with random track selection.
 */
export function useSyariahAudio() {
  const isPlaying = ref(false)
  let audio = null
  let wasPlayingBeforeHide = false
  let currentIndex = Math.floor(Math.random() * PLAYLIST.length)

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

  function playNextRandom() {
    currentIndex = (currentIndex + 1) % PLAYLIST.length
    if (audio) {
      audio.src = PLAYLIST[currentIndex]
      audio.play().catch(() => {
        isPlaying.value = false
      })
    }
  }

  function initAudio() {
    if (!audio) {
      audio = new Audio(PLAYLIST[currentIndex])
      audio.volume = 0.6
      audio.addEventListener('ended', playNextRandom)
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
      audio.removeEventListener('ended', playNextRandom)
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

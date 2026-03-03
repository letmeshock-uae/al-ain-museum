import { useCallback, useRef, useEffect } from 'react'
import { Howl } from 'howler'
import { useAudioStore } from '@/stores/useAudioStore'

const sounds: Record<string, Howl> = {}

function getOrCreateSound(name: string, frequency: number, duration: number): Howl {
  if (!sounds[name]) {
    // Create a simple tone using AudioContext as a data URI
    const ctx = new AudioContext()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const dest = ctx.createMediaStreamDestination()
    osc.connect(gain)
    gain.connect(dest)
    osc.frequency.value = frequency
    gain.gain.value = 0.3
    osc.start()
    osc.stop(ctx.currentTime + duration / 1000)

    // Fallback: create a silent Howl that we'll use as a placeholder
    sounds[name] = new Howl({
      src: ['data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA='],
      volume: 0.3,
    })
    ctx.close()
  }
  return sounds[name]
}

export function useAudio() {
  const { isMuted } = useAudioStore()
  const ctxRef = useRef<AudioContext | null>(null)

  useEffect(() => {
    return () => {
      ctxRef.current?.close()
    }
  }, [])

  const playTone = useCallback(
    (frequency: number, duration: number = 200, type: OscillatorType = 'sine') => {
      if (isMuted) return
      try {
        const ctx = new AudioContext()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.type = type
        osc.frequency.value = frequency
        gain.gain.setValueAtTime(0.2, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration / 1000)
        osc.start()
        osc.stop(ctx.currentTime + duration / 1000)
        setTimeout(() => ctx.close(), duration + 100)
      } catch {
        // AudioContext not available
      }
    },
    [isMuted]
  )

  const playClick = useCallback(() => playTone(800, 100, 'sine'), [playTone])
  const playCorrect = useCallback(() => {
    playTone(523, 150, 'sine')
    setTimeout(() => playTone(659, 150, 'sine'), 150)
    setTimeout(() => playTone(784, 300, 'sine'), 300)
  }, [playTone])
  const playIncorrect = useCallback(() => {
    playTone(300, 300, 'sawtooth')
  }, [playTone])
  const playComplete = useCallback(() => {
    playTone(523, 150, 'sine')
    setTimeout(() => playTone(659, 150, 'sine'), 150)
    setTimeout(() => playTone(784, 150, 'sine'), 300)
    setTimeout(() => playTone(1047, 400, 'sine'), 450)
  }, [playTone])

  return { playClick, playCorrect, playIncorrect, playComplete }
}
